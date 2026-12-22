document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. ESCONDER TOPO NO RODAPÉ & BOTÃO WHATSAPP
  // ==========================================
  const iconeWhats = document.querySelector(".icone-whats-animado");
  const topo = document.querySelector(".topo");
  const rodape = document.querySelector(".roda-pe");

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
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
    },
    { passive: true },
  );

  if (topo && rodape) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            topo.classList.add("escondido");
          } else {
            topo.classList.remove("escondido");
          }
        });
      },
      {
        root: null,
        threshold: 0.01,
      },
    );

    observer.observe(rodape);
  }

  // ==========================================
  // 2. ENVIO DO FORMULÁRIO PARA O WHATSAPP
  // ==========================================
  const btnWhats = document.getElementById("btn-whatsapp");
  if (btnWhats) {
    btnWhats.addEventListener("click", () => {
      const elNome = document.getElementById("nome");
      const elTelefone = document.getElementById("telefone");
      const elMensagem = document.getElementById("mensagem");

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
      window.open(url, "_blank");
    });
  }

  // ==========================================
  // 3. FILTRO E EXPANSÃO DA GRADE DE OBRAS
  // ==========================================
  const botoes = document.querySelectorAll(".filtro-btn");
  const cards = Array.from(document.querySelectorAll(".obra-item"));
  const toggleBtn = document.getElementById("toggle-obras");
  const LIMITE_INICIAL = 6;

  let filtroAtual = "todas";
  let expandido = false;

  function renderObras() {
    const combinados = cards.filter(
      (card) =>
        filtroAtual === "todas" || card.dataset.categoria === filtroAtual,
    );

    cards.forEach((card) => card.classList.add("escondida"));
    combinados.forEach((card, idx) => {
      if (expandido || filtroAtual !== "todas" || idx < LIMITE_INICIAL) {
        card.classList.remove("escondida");
      }
    });

    if (!toggleBtn) return;
    if (filtroAtual !== "todas" || combinados.length <= LIMITE_INICIAL) {
      toggleBtn.style.display = "none";
    } else {
      toggleBtn.style.display = "inline-block";
      toggleBtn.textContent = expandido
        ? "Mostrar menos"
        : `Ver todas as ${combinados.length} obras`;
    }
  }

  botoes.forEach((btn) => {
    btn.addEventListener("click", () => {
      filtroAtual = btn.dataset.filtro;
      expandido = false;
      botoes.forEach((b) => b.classList.toggle("ativo", b === btn));
      renderObras();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      expandido = !expandido;
      renderObras();
    });
  }

  if (cards.length) {
    renderObras();
  }
});
