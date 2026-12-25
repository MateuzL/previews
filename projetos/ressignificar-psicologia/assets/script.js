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

  /* ---------- 3. Reveal suave ao rolar (à prova de falha) ----------
     O conteúdo nasce visível no CSS. Aqui, só escondemos o que está
     abaixo da dobra E com o observador funcionando. Hero nunca é
     escondido. Timeouts de segurança revelam tudo mesmo se o
     IntersectionObserver nunca disparar (ex.: mobile/cache). */
  var elementos = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  function revelar(el) {
    el.classList.remove("reveal-oculto");
    el.classList.add("visivel");
  }
  function revelarNaTela() {
    elementos.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) revelar(el);
    });
  }
  function revelarTodos() { elementos.forEach(revelar); }

  var observadorReveal = null;
  if ("IntersectionObserver" in window) {
    try {
      observadorReveal = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            revelar(entrada.target);
            observadorReveal.unobserve(entrada.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
    } catch (e) { observadorReveal = null; }
  }

  if (observadorReveal) {
    elementos.forEach(function (el) {
      var naTela = el.getBoundingClientRect().top < window.innerHeight * 0.96;
      var noHero = el.closest && el.closest(".hero");
      if (naTela || noHero) {
        revelar(el); // hero e o que já está na tela: visível de imediato
      } else {
        el.classList.add("reveal-oculto"); // só abaixo da dobra anima ao rolar
        observadorReveal.observe(el);
      }
    });
  } else {
    revelarTodos(); // sem IO: nada fica escondido
  }

  // Redes de segurança: scroll/resize/load/pageshow + timeouts.
  window.addEventListener("scroll", revelarNaTela, { passive: true });
  window.addEventListener("resize", revelarNaTela, { passive: true });
  window.addEventListener("load", revelarNaTela);
  window.addEventListener("pageshow", revelarNaTela);
  revelarNaTela();
  setTimeout(revelarNaTela, 600);
  setTimeout(revelarNaTela, 1500);
  setTimeout(revelarTodos, 8000); // teto absoluto: nada permanece invisível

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

