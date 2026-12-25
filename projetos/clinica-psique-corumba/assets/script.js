/* ==========================================================
   Clínica Psiquê — interações
   1. Menu mobile   2. Reveal ao rolar   3. Barra inferior
   4. Formulário → WhatsApp (com prévia)
   ========================================================== */
(function () {
  "use strict";
  var WHATS = "5567996531112"; // (67) 99653-1112 — número oficial com o 9

  /* ---------- 1. Menu mobile ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function () {
    var aberto = nav.classList.toggle("aberto");
    menuBtn.setAttribute("aria-expanded", aberto);
    menuBtn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("aberto");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") nav.classList.remove("aberto");
  });

  /* ---------- 2. Reveal ao rolar (calmo, uma vez) ---------- */
  var itens = document.querySelectorAll(".reveal");
  window.__psiqueReveal = true;
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("visivel");
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });
    itens.forEach(function (el) { obs.observe(el); });
  } else {
    itens.forEach(function (el) { el.classList.add("visivel"); });
  }
  /* Failsafe: nada fica invisível se o observer não disparar */
  setTimeout(function () {
    itens.forEach(function (el) { el.classList.add("visivel"); });
  }, 3500);

  /* ---------- 3. Barra inferior: só depois que o hero sai ---------- */
  var barra = document.getElementById("barraMobile");
  var heroCtas = document.getElementById("heroCtas");
  if ("IntersectionObserver" in window && barra && heroCtas) {
    new IntersectionObserver(function (entradas) {
      barra.classList.toggle("mostrar", !entradas[0].isIntersecting);
    }, { threshold: 0 }).observe(heroCtas);
  }

  /* ---------- 4. Formulário → WhatsApp ---------- */
  var fNome = document.getElementById("fNome");
  var fPublico = document.getElementById("fPublico");
  var fModalidade = document.getElementById("fModalidade");
  var fProf = document.getElementById("fProf");
  var fMsg = document.getElementById("fMsg");
  var previa = document.getElementById("previa");

  function montarMensagem() {
    var linhas = ["Olá! Gostaria de agendar um atendimento na Clínica Psiquê."];
    if (fNome.value.trim()) linhas.push("Meu nome é " + fNome.value.trim() + ".");
    linhas.push("Atendimento para: " + fPublico.value + " · " + fModalidade.value + ".");
    if (fProf.value) linhas.push("Profissional de preferência: " + fProf.value + ".");
    if (fMsg.value.trim()) linhas.push(fMsg.value.trim());
    return linhas.join("\n");
  }
  function atualizarPrevia() { previa.textContent = montarMensagem(); }
  [fNome, fPublico, fModalidade, fProf, fMsg].forEach(function (el) {
    el.addEventListener("input", atualizarPrevia);
    el.addEventListener("change", atualizarPrevia);
  });
  atualizarPrevia();

  document.getElementById("formAgendar").addEventListener("submit", function (e) {
    e.preventDefault();
    window.open("https://wa.me/" + WHATS + "?text=" + encodeURIComponent(montarMensagem()), "_blank");
  });

  /* Botões "Agendar com ..." pré-selecionam a profissional */
  document.querySelectorAll(".prof-cta").forEach(function (btn) {
    btn.addEventListener("click", function () {
      fProf.value = btn.getAttribute("data-prof");
      atualizarPrevia();
      document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
    });
  });
})();

