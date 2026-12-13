(function () {

    const $ = id => document.getElementById(id);

    const preview = document.querySelector(
        ".preview-acessibilidade"
    );

    /* =========================================
       PREVIEW DE ACESSIBILIDADE
    ========================================= */

    function atualizar() {

        if (!preview) return;

        const alto = $("altoContraste")?.checked;

        const escuro =
            document.documentElement.dataset.tema === "escuro";

        const tamanhos = {
            pequeno: "13px",
            normal: "16px",
            grande: "19px",
            "extra-grande": "22px"
        };

        preview.style.setProperty(
            "--preview-bg",
            alto ? "#000" : escuro ? "#1e293b" : "#f8fafc"
        );

        preview.style.setProperty(
            "--preview-fg",
            alto ? "#fff" : escuro ? "#e2e8f0" : "#334155"
        );

        preview.style.setProperty(
            "--preview-size",
            tamanhos[$("tamanhoFonte")?.value] || "16px"
        );

    }

    document.addEventListener("change", atualizar);

    window.addEventListener(
        "tripinsight:preferencias-alteradas",
        () => requestAnimationFrame(atualizar)
    );

    requestAnimationFrame(atualizar);


    /* =========================================
       EXCLUSÃO DA CONTA
    ========================================= */

    const modal = $("modalExcluirConta");
    const abrir = $("abrirExcluirConta");
    const senha = $("senhaExcluirConta");
    const texto = $("confirmacaoExcluirConta");
    const confirmar = $("confirmarExcluirConta");
    const msg = $("mensagemExcluirConta");

    const aviso = document.querySelector(
        ".zona-perigo .aviso-configuracao"
    );

    if (
        !modal ||
        !abrir ||
        !senha ||
        !texto ||
        !confirmar ||
        !msg
    ) return;

    let ocupado = false;
    let temSenhaLocal = false;
    let contaVerificada = false;


    /* =========================================
       VALIDAR CONFIRMAÇÃO
    ========================================= */

    function validar() {

        confirmar.disabled =
            ocupado ||
            !contaVerificada ||
            !temSenhaLocal ||
            !senha.value ||
            texto.value.trim().toUpperCase() !== "EXCLUIR";

    }


    /* =========================================
       VERIFICAR SEGURANÇA DA CONTA
    ========================================= */

    async function verificarConta() {

        abrir.disabled = true;
        contaVerificada = false;

        if (aviso) {
            aviso.textContent =
                "Verificando a segurança da sua conta...";
        }

        try {

            const resposta = await TripAuth.apiFetch(
                "/auth/identidades",
                { cache: "no-store" }
            );

            if (!resposta.ok) {
                throw new Error(
                    "Não foi possível verificar sua conta."
                );
            }

            const dados = await resposta.json();

            if (typeof dados.tem_senha_local !== "boolean") {
                throw new Error(
                    "Não foi possível verificar sua senha."
                );
            }

            temSenhaLocal = dados.tem_senha_local;
            contaVerificada = true;

            abrir.disabled = false;

            if (aviso) {

                aviso.textContent = temSenhaLocal
                    ? "Para excluir sua conta, confirme sua senha."
                    : "Por segurança, será necessário definir uma senha antes de excluir sua conta.";

            }

        } catch (erro) {

            abrir.disabled = true;

            if (aviso) {
                aviso.textContent =
                    "Não foi possível verificar sua conta. Atualize a página e tente novamente.";
            }

        }

        validar();

    }


    /* =========================================
       ABRIR EXCLUSÃO
    ========================================= */

    abrir.onclick = async () => {

        if (ocupado || !contaVerificada) return;

        if (!temSenhaLocal) {

            const continuar = await TripAvisos.confirmar({

                titulo: "Confirme sua identidade",

                mensagem:
                    "Sua conta ainda não possui uma senha local. " +
                    "Para sua segurança, defina uma senha através " +
                    "do link enviado ao seu e-mail. Depois, volte " +
                    "ao perfil para concluir a exclusão."

            });

            if (continuar) {

                window.location.href =
                    "recuperar-senha.html";

            }

            return;

        }

        senha.value = "";
        texto.value = "";
        msg.textContent = "";

        validar();

        if (!modal.open) {
            modal.showModal();
        }

        senha.focus();

    };


    /* =========================================
       FECHAR MODAL
    ========================================= */

    function fecharModal() {

        if (ocupado) return;

        modal.close();

        senha.value = "";
        texto.value = "";
        msg.textContent = "";

        validar();

    }

    for (const id of [
        "fecharExcluirConta",
        "cancelarExcluirConta"
    ]) {

        const botao = $(id);

        if (botao) {
            botao.onclick = fecharModal;
        }

    }

    modal.addEventListener("cancel", evento => {

        evento.preventDefault();

        if (!ocupado) {
            fecharModal();
        }

    });

    senha.addEventListener("input", validar);
    texto.addEventListener("input", validar);


    /* =========================================
       CONFIRMAR EXCLUSÃO PERMANENTE
    ========================================= */

    confirmar.onclick = async () => {

        if (confirmar.disabled || ocupado) return;

        ocupado = true;

        const textoOriginal = confirmar.textContent;

        confirmar.textContent = "Excluindo...";

        senha.disabled = true;
        texto.disabled = true;

        msg.textContent = "";

        validar();

        try {

            const resposta = await TripAuth.apiFetch(
                "/auth/conta",
                {
                    method: "DELETE",

                    ignorar401: true,

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        senha_atual: senha.value,

                        confirmacao:
                            texto.value.trim().toUpperCase()

                    })
                }
            );

            if (!resposta.ok) {

                const dados = await resposta
                    .json()
                    .catch(() => ({}));

                throw new Error(

                    typeof dados.detail === "string"

                        ? dados.detail

                        : "Não foi possível excluir sua conta."

                );

            }

            senha.value = "";
            texto.value = "";

            msg.textContent =
                "Sua conta foi excluída com sucesso.";

            TripAuth.limparSessaoLocal();

            window.location.replace("index.html");

        } catch (erro) {

            msg.textContent =
                erro.message ||
                "Ocorreu um erro ao excluir sua conta.";

        } finally {

            ocupado = false;

            senha.disabled = false;
            texto.disabled = false;

            confirmar.textContent = textoOriginal;

            validar();

        }

    };


    /* =========================================
       INICIALIZAÇÃO
    ========================================= */

    verificarConta();

    window.addEventListener("pageshow", evento => {

        if (evento.persisted) {
            verificarConta();
        }

    });

})();