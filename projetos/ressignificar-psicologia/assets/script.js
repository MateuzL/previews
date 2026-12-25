/* ============================================================
   RESSIGNIFICAR — interações
   1. Menu mobile · 2. Cabeçalho ao rolar · 3. Reveal ao rolar
   4. Barra inferior mobile · 5. Formulário → WhatsApp · 6. Ano
   ============================================================ */
(function () {
  "use strict";

  var WHATSAPP = "5567996982226"; // (67) 99698-2226 — número principal da clínica

  /* ---------- 1. Menu mobile ---------- */
  var botaoMenu = document.getElementById("menuBotao");
  var menu = document.getElementById("menu");

  function fecharMenu() {
    menu.classList.remove("aberto");
    botaoMenu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
  }

  botaoMenu.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    botaoMenu.classList.toggle("aberto", aberto);
    botaoMenu.setAttribute("aria-expanded", String(aberto));
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });

  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", fecharMenu);
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") fecharMenu();
  });

  /* ---------- 2. Cabeçalho ganha sombra ao rolar ---------- */
  var topo = document.getElementById("topo");
  function aoRolar() {
    topo.classList.toggle("rolou", window.scrollY > 12);
  }
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  /* ---------- 3. Reveal suave ao rolar ---------- */
  var elementos = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observadorReveal = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observadorReveal.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    elementos.forEach(function (el) { observadorReveal.observe(el); });
  } else {
    elementos.forEach(function (el) { el.classList.add("visivel"); });
  }
  // Fallback de segurança: se algo já passou pela tela sem revelar, revela.
  function revelarPassados() {
    elementos.forEach(function (el) {
      if (!el.classList.contains("visivel") && el.getBoundingClientRect().top < window.innerHeight * 0.94) {
        el.classList.add("visivel");
      }
    });
  }
  window.addEventListener("scroll", revelarPassados, { passive: true });
  window.addEventListener("load", revelarPassados);

  /* ---------- 4. Barra inferior mobile ----------
     Só aparece quando os botões do hero saem da tela e some
     de novo quando o formulário de contato está visível,
     para nunca duplicar o botão de agendar. */
  var barra = document.getElementById("barraMobile");
  var heroAcoes = document.getElementById("heroAcoes");
  var contato = document.getElementById("contato");
  var heroVisivel = true;
  var contatoVisivel = false;

  function atualizarBarra() {
    barra.classList.toggle("visivel", !heroVisivel && !contatoVisivel);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entradas) {
      heroVisivel = entradas[0].isIntersecting;
      atualizarBarra();
    }, { threshold: 0.1 }).observe(heroAcoes);

    new IntersectionObserver(function (entradas) {
      contatoVisivel = entradas[0].isIntersecting;
      atualizarBarra();
    }, { threshold: 0.08 }).observe(contato);
  }

  /* ---------- 5. Formulário → mensagem pronta no WhatsApp ---------- */
  var formulario = document.getElementById("formulario");
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    var dados = new FormData(formulario);
    var nome = (dados.get("nome") || "").toString().trim();
    var area = (dados.get("area") || "").toString();
    var preferencia = (dados.get("preferencia") || "").toString();
    var mensagem = (dados.get("mensagem") || "").toString().trim();

    var linhas = [
      "Olá! Meu nome é " + nome + ".",
      "Procuro: " + area + ".",
      "Preferência de atendimento: " + preferencia + "."
    ];
    if (mensagem) linhas.push("Mensagem: " + mensagem);

    var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(linhas.join("\n"));
    window.open(url, "_blank", "noopener");
  });

  /* ---------- 6. Ano atual no rodapé ---------- */
  document.getElementById("ano").textContent = String(new Date().getFullYear());
})();

