
import asyncio
import logging
import os
import re
from contextlib import suppress

import requests
from fastapi import APIRouter, HTTPException, Response
from sqlalchemy import Column, String, text

from database import Base, SessionLocal
from models import Usuario, Experiencia


router = APIRouter()

logger = logging.getLogger("tripinsight.storage")

LIMITE = 10_000_000

MIMES = {
    "jpg": "image/jpeg",
    "png": "image/png",
    "webp": "image/webp"
}

PADRAO = re.compile(
    r"(perfil/usuario_|experiencias/exp_)[0-9]+_[0-9a-f]{32}\.(jpg|png|webp)"
)


class ExclusaoUploadPendente(Base):

    __tablename__ = "exclusoes_upload_pendentes"

    caminho = Column(String(255), primary_key=True)


def usar_storage_remoto():

    url = os.getenv("SUPABASE_URL", "").strip().rstrip("/")
    chave = os.getenv("SUPABASE_STORAGE_KEY", "").strip()
    bucket = os.getenv("SUPABASE_STORAGE_BUCKET", "").strip()

    prod = (
        os.getenv("RENDER", "").lower() == "true"
        or os.getenv("TRIPINSIGHT_ENV", "").lower() in
        ("production", "producao", "prod")
        or os.getenv("DATABASE_URL", "").startswith(
            ("postgresql", "postgres://")
        )
    )

    if not (url or chave or bucket or prod):
        return False

    if (
        not re.fullmatch(r"https://[a-z0-9]+\.supabase\.co", url)
        or not chave.startswith("sb_secret_")
        or bucket != "tripinsight-uploads"
    ):
        raise RuntimeError(
            "Storage Supabase nao configurado corretamente."
        )

    return True


def chave_upload(caminho):

    if not caminho:
        return None

    caminho = str(caminho).lstrip("/")

    if not caminho.startswith("uploads/"):
        return None

    chave = caminho[len("uploads/"):]

    return chave if PADRAO.fullmatch(chave) else None


def _requisicao(metodo, rota, **kwargs):

    usar_storage_remoto()

    base = (
        os.environ["SUPABASE_URL"].strip().rstrip("/")
        + "/storage/v1"
    )

    headers = {
        "apikey": os.environ["SUPABASE_STORAGE_KEY"].strip()
    }

    headers.update(kwargs.pop("headers", {}))

    try:
        return requests.request(
            metodo,
            base + rota,
            headers=headers,
            timeout=(5, 20),
            allow_redirects=False,
            **kwargs
        )

    except requests.RequestException:
        raise HTTPException(
            503,
            "Armazenamento temporariamente indisponivel."
        )


def _ausente(resposta):

    if resposta.status_code == 404:
        return True

    if resposta.status_code == 400:
        try:
            return str(resposta.json().get("statusCode")) == "404"
        except (ValueError, AttributeError):
            pass

    return False


def salvar_remoto(chave, dados):

    if not PADRAO.fullmatch(chave):
        raise HTTPException(400, "Nome de imagem invalido.")

    if len(dados) > LIMITE:
        raise HTTPException(
            413,
            "Imagem processada excede 10 MB."
        )

    bucket = os.environ["SUPABASE_STORAGE_BUCKET"].strip()
    mime = MIMES[chave.rsplit(".", 1)[1]]

    resposta = _requisicao(
        "POST",
        f"/object/{bucket}/{chave}",
        data=dados,
        headers={
            "Content-Type": mime,
            "x-upsert": "false"
        }
    )

    if not 200 <= resposta.status_code < 300:

        logger.warning(
            "Falha ao salvar imagem: HTTP %s",
            resposta.status_code
        )

        raise HTTPException(
            503,
            "Nao foi possivel salvar a imagem."
        )


def _vinculada(db, caminho):

    if caminho.startswith("uploads/perfil/"):

        return db.query(Usuario.id).filter(
            Usuario.foto_perfil == caminho
        ).first() is not None

    return db.query(Experiencia.id).filter(
        Experiencia.imagem_url == caminho
    ).first() is not None


@router.get(
    "/uploads/{subpasta}/{nome}",
    include_in_schema=False
)
def servir_imagem(subpasta: str, nome: str):

    caminho = f"uploads/{subpasta}/{nome}"
    chave = chave_upload(caminho)

    if not chave:
        raise HTTPException(404, "Imagem nao encontrada.")

    with SessionLocal() as db:

        if not _vinculada(db, caminho):
            raise HTTPException(
                404,
                "Imagem nao encontrada."
            )

    bucket = os.environ["SUPABASE_STORAGE_BUCKET"].strip()

    resposta = _requisicao(
        "GET",
        f"/object/authenticated/{bucket}/{chave}"
    )

    if _ausente(resposta):
        raise HTTPException(404, "Imagem nao encontrada.")

    if (
        resposta.status_code != 200
        or len(resposta.content) > LIMITE
    ):
        raise HTTPException(
            503,
            "Imagem temporariamente indisponivel."
        )

    return Response(
        resposta.content,
        media_type=MIMES[chave.rsplit(".", 1)[1]],
        headers={
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
        }
    )


def agendar_exclusao_upload(db, caminho):

    chave = chave_upload(caminho)

    if not chave or not usar_storage_remoto():
        return

    if db.get_bind().dialect.name == "postgresql":
        from sqlalchemy.dialects.postgresql import insert
    else:
        from sqlalchemy.dialects.sqlite import insert

    db.execute(
        insert(ExclusaoUploadPendente)
        .values(caminho=f"uploads/{chave}")
        .on_conflict_do_nothing(index_elements=["caminho"])
    )


def _tentar_excluir(caminho):

    chave = chave_upload(caminho)

    if not chave:
        return

    try:

        with SessionLocal() as db:

            if _vinculada(db, caminho):
                return

        bucket = os.environ["SUPABASE_STORAGE_BUCKET"].strip()

        resposta = _requisicao(
            "DELETE",
            f"/object/{bucket}/{chave}"
        )

        if not (
            200 <= resposta.status_code < 300
            or _ausente(resposta)
        ):

            logger.warning(
                "Exclusao de imagem pendente: HTTP %s",
                resposta.status_code
            )

            return

        with SessionLocal.begin() as db:

            db.query(ExclusaoUploadPendente).filter_by(
                caminho=caminho
            ).delete()

    except Exception:

        logger.warning(
            "Exclusao de imagem sera tentada novamente."
        )


def remover_remoto(caminho):

    chave = chave_upload(caminho)

    if not chave:
        return

    caminho = f"uploads/{chave}"

    try:

        with SessionLocal.begin() as db:
            agendar_exclusao_upload(db, caminho)

    except Exception:

        logger.warning(
            "Nao foi possivel registrar exclusao de imagem."
        )

    _tentar_excluir(caminho)


def proteger_fila(engine):

    if engine.dialect.name == "postgresql":

        with engine.begin() as conn:

            conn.execute(
                text(
                    "ALTER TABLE public.exclusoes_upload_pendentes "
                    "ENABLE ROW LEVEL SECURITY"
                )
            )


def processar_pendencias():

    with SessionLocal() as db:

        caminhos = [
            r[0]
            for r in db.query(
                ExclusaoUploadPendente.caminho
            ).limit(20).all()
        ]

    for caminho in caminhos:
        _tentar_excluir(caminho)


async def _limpeza_periodica():

    while True:

        try:
            await asyncio.to_thread(processar_pendencias)

        except Exception:
            logger.warning(
                "Fila de exclusoes temporariamente indisponivel."
            )

        await asyncio.sleep(60)


_tarefa = None


@router.on_event("startup")
async def iniciar_limpeza():

    global _tarefa

    _tarefa = asyncio.create_task(_limpeza_periodica())


@router.on_event("shutdown")
async def parar_limpeza():

    if _tarefa:

        _tarefa.cancel()

        with suppress(asyncio.CancelledError):
            await _tarefa
