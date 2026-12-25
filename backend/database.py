import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine, event
from sqlalchemy.engine import make_url
from sqlalchemy.orm import sessionmaker, declarative_base


BASE_DIR = Path(__file__).resolve().parent

load_dotenv(BASE_DIR / ".env")


# IDENTIFICAÇÃO DO AMBIENTE

IS_RENDER = os.getenv("RENDER", "").lower() == "true"

AMBIENTE = os.getenv("TRIPINSIGHT_ENV", "").strip().lower()

IS_PRODUCAO = IS_RENDER or AMBIENTE in (
    "production",
    "producao",
    "prod"
)


# CONFIGURAÇÃO DO BANCO

DATABASE_URL = os.getenv("DATABASE_URL", "").strip()

if not DATABASE_URL:

    if IS_PRODUCAO:
        raise RuntimeError(
            "DATABASE_URL não configurada em produção."
        )

    DATABASE_URL = (
        f"sqlite:///{BASE_DIR / 'tripinsight.db'}"
    )


# COMPATIBILIDADE COM POSTGRESQL

if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace(
        "postgres://",
        "postgresql://",
        1
    )


# SQLITE - DESENVOLVIMENTO LOCAL

if DATABASE_URL.startswith("sqlite"):

    if IS_PRODUCAO:
        raise RuntimeError(
            "SQLite não permitido em produção. "
            "Configure o PostgreSQL."
        )

    engine = create_engine(
        DATABASE_URL,
        connect_args={
            "check_same_thread": False
        },
        pool_pre_ping=True
    )

    @event.listens_for(engine, "connect")
    def ativar_foreign_keys_sqlite(
        dbapi_connection,
        _connection_record
    ):
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA foreign_keys=ON")
        cursor.close()


# POSTGRESQL - SUPABASE

elif DATABASE_URL.startswith("postgresql"):

    url = make_url(DATABASE_URL)

    url = url.set(
        drivername="postgresql+psycopg"
    )

    if IS_PRODUCAO and "sslmode" not in url.query:
        url = url.update_query_dict({
            "sslmode": "require"
        })

    engine = create_engine(
        url,
        pool_pre_ping=True,
        pool_recycle=300,
        pool_size=3,
        max_overflow=2,
        pool_timeout=30,
        connect_args={
            "connect_timeout": 15
        }
    )


else:
    raise RuntimeError(
        "Tipo de banco de dados não suportado."
    )


# SESSÕES DO BANCO

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


# BASE DOS MODELOS

Base = declarative_base()