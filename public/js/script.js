document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. CONTROLE DO CARROSSEL 3D (PAUSA/PLAY)
    // ==========================================
    const carrossel = document.querySelector(".content-carrossel");

    if (carrossel) {
        let isPaused = false;

        const toggleCarrossel = () => {
            isPaused = !isPaused;
            if (isPaused) {
                carrossel.style.animationPlayState = "paused";
                carrossel.setAttribute("aria-live", "polite");
            } else {
                carrossel.style.animationPlayState = "running";
                carrossel.setAttribute("aria-live", "off");
            }
        };

        carrossel.addEventListener("click", toggleCarrossel);
        carrossel.addEventListener("touchend", (e) => {
            e.preventDefault();
            toggleCarrossel();
        });
    }

    // ==========================================
    // 2. PROTEÇÃO PARA BOTÕES ANTIGOS (Onde dava o erro!)
    // ==========================================
    // Se esses botões (btnEsquerda/btnDireita) existirem em alguma página, eles funcionam. 
    // Se não existirem, o código segue em frente sem quebrar!
    const btnEsquerda = document.querySelector(".btn-esquerda") || document.getElementById("btn-esquerda");
    if (btnEsquerda) {
        btnEsquerda.addEventListener("click", () => {
            if (typeof index !== "undefined" && index > 0) {
                index--;
                if (typeof atualizarCarrossel === "function") atualizarCarrossel();
            }
        });
    }

    const btnDireita = document.querySelector(".btn-direita") || document.getElementById("btn-direita");
    if (btnDireita) {
        btnDireita.addEventListener("click", () => {
            // Adapte para a sua lógica antiga se ainda usar em outra página
            if (typeof index !== "undefined") {
                index++;
                if (typeof atualizarCarrossel === "function") atualizarCarrossel();
            }
        });
    }

    // ==========================================
    // 3. ESCONDER TOPO NO RODAPÉ & BOTÃO WHATSAPP
    // ==========================================
    const iconeWhats = document.querySelector(".icone-whats-animado");
    const topo = document.querySelector(".topo");
    const rodape = document.querySelector(".roda-pe");

    // 3.1. Controle de rolagem do ícone do WhatsApp
    let ticking = false;
    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                if (iconeWhats) {
                    iconeWhats.classList.toggle("mostrar", scrollY > 100);
                    iconeWhats.classList.toggle("escondido", scrollY <= 100);
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // 3.2. Controle do Topo Fixo (Intersection Observer)
    if (topo && rodape) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    topo.classList.add("escondido");
                } else {
                    topo.classList.remove("escondido");
                }
            });
        }, {
            root: null,
            threshold: 0.01 // Recolhe o menu assim que o rodapé aponta na tela
        });

        observer.observe(rodape);
    }

    // ==========================================
    // 4. ENVIO DO FORMULÁRIO PARA O WHATSAPP
    // ==========================================
    const btnWhats = document.getElementById('btn-whatsapp');
    if (btnWhats) {
        btnWhats.addEventListener('click', () => {
            const elNome = document.getElementById('nome');
            const elTelefone = document.getElementById('telefone');
            const elMensagem = document.getElementById('mensagem');

            if (!elNome || !elTelefone || !elMensagem) return;

            const nome = elNome.value.trim();
            const telefone = elTelefone.value.trim();
            const mensagem = elMensagem.value.trim();

            if (!nome || !telefone || !mensagem) {
                alert("Preencha todos os campos antes de enviar.");
                return;
            }

            const texto = `Olá, meu nome é ${nome}. Telefone: ${telefone}. Mensagem: ${mensagem}`;
            const url = `https://wa.me/5519986005315?text=${encodeURIComponent(texto)}`;
            window.open(url, '_blank');
        });
    }
});

// ==========================================
// 5. INICIALIZAÇÃO GERAL
// ==========================================
window.addEventListener('load', () => {
    if (typeof medirDimensoes === "function") {
        medirDimensoes();
    }
});