/* =========================================================
   TRIPINSIGHT | ANIMAÇÕES DA PÁGINA SOBRE NÓS
========================================================= */

(function () {

    "use strict";

    const pagina = document.querySelector(".sobre-pagina");

    if (!pagina) {
        return;
    }

    const raiz = document.documentElement;

    const mediaMovimento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const elementos = Array.from(
        pagina.querySelectorAll(".sobre-revelar")
    );

    let observador = null;


    /* =====================================================
       PREFERÊNCIAS DE ACESSIBILIDADE
    ===================================================== */

    function reduzirMovimento() {

        return (
            mediaMovimento.matches ||
            raiz.getAttribute("data-reduzir-animacoes") === "true" ||
            raiz.getAttribute("data-alto-contraste") === "true"
        );

    }


    /* =====================================================
       ANIMAÇÕES DURANTE A ROLAGEM
    ===================================================== */

    function atualizarAnimacoes() {

        if (observador) {

            observador.disconnect();

        }

        observador = null;

        if (
            reduzirMovimento() ||
            !("IntersectionObserver" in window)
        ) {
            return;
        }

        observador = new IntersectionObserver(

            function (entradas, instancia) {

                entradas.forEach(function (entrada) {

                    if (entrada.isIntersecting) {

                        instancia.unobserve(entrada.target);

                        entrada.target.classList.add(
                            "sobre-visivel"
                        );

                    }

                });

            },

            {
                threshold: 0.08,
                rootMargin: "0px 0px -15px 0px"
            }

        );

        elementos.forEach(function (elemento) {

            const caixa = elemento.getBoundingClientRect();

            /* Evita animações atrasadas nos elementos
               que já estão visíveis na tela. */

            if (
                elemento.classList.contains("sobre-visivel") ||
                (
                    caixa.top < window.innerHeight &&
                    caixa.bottom > 0
                )
            ) {
                return;
            }

            if (caixa.bottom <= 0) {
                return;
            }

            observador.observe(elemento);

        });

    }


    /* INICIALIZAR ANIMAÇÕES */

    atualizarAnimacoes();


    /* =====================================================
       MONITORAR ALTERAÇÕES NAS PREFERÊNCIAS
    ===================================================== */

    if (typeof mediaMovimento.addEventListener === "function") {

        mediaMovimento.addEventListener(
            "change",
            atualizarAnimacoes
        );

    } else if (typeof mediaMovimento.addListener === "function") {

        mediaMovimento.addListener(atualizarAnimacoes);

    }


    if ("MutationObserver" in window) {

        const observadorPreferencias = new MutationObserver(
            atualizarAnimacoes
        );

        observadorPreferencias.observe(raiz, {

            attributes: true,

            attributeFilter: [
                "data-reduzir-animacoes",
                "data-alto-contraste"
            ]

        });

    }


    /* =====================================================
       NAVEGAÇÃO ENTRE AS SEÇÕES
    ===================================================== */

    const atalhos = Array.from(
        pagina.querySelectorAll(".sobre-atalhos a")
    );

    const secoes = atalhos.map(function (atalho) {

        return document.getElementById(
            atalho.hash.slice(1)
        );

    }).filter(Boolean);

    let frame = 0;


    /* ATUALIZAR SEÇÃO ATUAL */

    function atualizarAtalhos() {

        frame = 0;

        const referencia = Math.min(
            window.innerHeight * 0.32,
            220
        );

        let atual = null;

        secoes.forEach(function (secao) {

            const caixa = secao.getBoundingClientRect();

            if (
                caixa.top <= referencia &&
                caixa.bottom > referencia
            ) {

                atual = secao.id;

            }

        });

        atalhos.forEach(function (atalho) {

            const ativo = (
                atalho.hash === "#" + atual
            );

            atalho.classList.toggle(
                "atalho-ativo",
                ativo
            );

            if (ativo) {

                atalho.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                atalho.removeAttribute(
                    "aria-current"
                );

            }

        });

    }


    /* OTIMIZAÇÃO DA ROLAGEM */

    function agendarAtalhos() {

        if (!frame) {

            frame = window.requestAnimationFrame(
                atualizarAtalhos
            );

        }

    }


    /* EVENTOS */

    window.addEventListener(
        "scroll",
        agendarAtalhos,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        agendarAtalhos,
        { passive: true }
    );

    window.addEventListener(
        "pageshow",
        agendarAtalhos
    );

    atualizarAtalhos();

})();