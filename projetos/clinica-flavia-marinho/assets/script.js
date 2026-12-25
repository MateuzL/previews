/* ============================================================
   Clínica Flávia Marinho — interações
   01 Reveal de scroll · 02 Menu mobile · 03 Índice clínico
   04 Barra inferior mobile · 05 Formulário → WhatsApp
   ============================================================ */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var WHATS = "5567984665430";

  /* ---------- 01 · Reveal de scroll (desktop e mobile) ---------- */
  /* Checagem por posição: dispara ao rolar e também serve de fallback
     para capturas de página inteira, onde o observador não recalcula. */
  var alvos = Array.prototype.slice.call(
    document.querySelectorAll(".reveal, .reveal-img"));
  function revelarVisiveis() {
    var limite = window.innerHeight * 0.94;
    alvos = alvos.filter(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < limite && r.bottom > 0) {
        el.classList.add("dentro");
        return false;
      }
      return true;
    });
    if (!alvos.length) {
      window.removeEventListener("scroll", revelarVisiveis);
      window.removeEventListener("resize", revelarVisiveis);
      clearInterval(relogio);
    }
  }
  window.addEventListener("scroll", revelarVisiveis, { passive: true });
  window.addEventListener("resize", revelarVisiveis);
  var relogio = setInterval(revelarVisiveis, 450);
  revelarVisiveis();

  /* ---------- 02 · Menu mobile ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var menuMobile = document.getElementById("menuMobile");
  function fecharMenu() {
    menuMobile.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Abrir menu");
  }
  menuBtn.addEventListener("click", function () {
    var abrir = menuMobile.hidden;
    menuMobile.hidden = !abrir;
    menuBtn.setAttribute("aria-expanded", String(abrir));
    menuBtn.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  });
  menuMobile.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", fecharMenu);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menuMobile.hidden) { fecharMenu(); menuBtn.focus(); }
  });

  /* ---------- 03 · Índice clínico (acordeão de especialidades) ---------- */
  document.querySelectorAll(".indice-item").forEach(function (item) {
    var cab = item.querySelector(".indice-cab");
    var corpo = item.querySelector(".indice-corpo");
    var sinal = item.querySelector(".indice-sinal");
    cab.addEventListener("click", function () {
      var abrir = corpo.hidden;
      /* Fecha os demais para manter o índice enxuto */
      document.querySelectorAll(".indice-item").forEach(function (outro) {
        outro.querySelector(".indice-corpo").hidden = true;
        outro.querySelector(".indice-cab").setAttribute("aria-expanded", "false");
        outro.querySelector(".indice-sinal").textContent = "+";
      });
      corpo.hidden = !abrir;
      cab.setAttribute("aria-expanded", String(abrir));
      sinal.textContent = abrir ? "−" : "+";
    });
  });

  /* ---------- 04 · Barra inferior: só depois que o hero sai ---------- */
  var barra = document.getElementById("barraMobile");
  var hero = document.getElementById("inicio");
  var linksBarra = barra.querySelectorAll("a");
  function alternarBarra(visivel) {
    barra.classList.toggle("visivel", visivel);
    barra.setAttribute("aria-hidden", String(!visivel));
    linksBarra.forEach(function (a) { a.tabIndex = visivel ? 0 : -1; });
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entradas) {
      alternarBarra(!entradas[0].isIntersecting);
    }, { threshold: 0.08 }).observe(hero);
  }

  /* ---------- 05 · Formulário → mensagem pronta no WhatsApp ---------- */
  document.getElementById("formAgendar").addEventListener("submit", function (e) {
    e.preventDefault();
    var dados = new FormData(e.target);
    var nome = (dados.get("nome") || "").toString().trim();
    var area = (dados.get("area") || "").toString();
    var mensagem = (dados.get("mensagem") || "").toString().trim();
    var texto = "Olá! Sou " + nome + " e gostaria de agendar uma avaliação de " +
      area + " na Clínica Flávia Marinho." +
      (mensagem ? "\nO que procuro: " + mensagem : "");
    window.open("https://wa.me/" + WHATS + "?text=" + encodeURIComponent(texto),
      "_blank", "noopener");
  });
})();
