/* ==========================================================
   Clínica Maiara Lima — interações
   1. Barra superior ganha fio ao rolar
   2. Menu mobile (abre/fecha, Escape, trava rolagem)
   3. Reveal ao rolar (desktop e mobile)
   4. Palavra-fantasma dos divisores com parallax sutil
   5. Barra inferior mobile só após os botões do hero saírem
   6. Formulário que monta a mensagem do WhatsApp
   ========================================================== */
(function () {
  "use strict";
  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Barra superior ---------- */
  var topbar = document.querySelector(".topbar");
  function aoRolarTopo() {
    topbar.classList.toggle("rolou", window.scrollY > 24);
  }
  window.addEventListener("scroll", aoRolarTopo, { passive: true });
  aoRolarTopo();

  /* ---------- 2. Menu mobile ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var menuMobile = document.getElementById("menuMobile");
  function fecharMenu() {
    menuMobile.classList.remove("aberto");
    menuMobile.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Abrir menu");
    document.body.style.overflow = "";
  }
  menuBtn.addEventListener("click", function () {
    var aberto = menuMobile.hidden;
    menuMobile.hidden = !aberto;
    menuMobile.classList.toggle("aberto", aberto);
    menuBtn.setAttribute("aria-expanded", String(aberto));
    menuBtn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = aberto ? "hidden" : "";
  });
  menuMobile.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", fecharMenu);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fecharMenu();
  });

  /* ---------- 3. Reveal ao rolar ----------
     Conteúdo visível por padrão. O JS marca .aguardando apenas no que
     está abaixo da dobra e revela conforme a rolagem (desktop/mobile).
     Sem JS, ou se algo falhar, nada fica oculto. */
  var alvos = Array.prototype.slice.call(
    document.querySelectorAll(".reveal, .sobre-foto, .clinica-foto, .divisor")
  );
  function revelarVisiveis() {
    var limite = window.innerHeight * 0.88;
    alvos = alvos.filter(function (el) {
      if (el.getBoundingClientRect().top < limite) {
        el.classList.remove("aguardando");
        el.classList.add("visivel");
        return false;
      }
      return true;
    });
  }
  if (!reduzMovimento) {
    var limiteInicial = window.innerHeight * 0.88;
    alvos.forEach(function (el) {
      if (el.getBoundingClientRect().top >= limiteInicial) {
        el.classList.add("aguardando");
      } else {
        el.classList.add("visivel");
      }
    });
    alvos = alvos.filter(function (el) { return el.classList.contains("aguardando"); });
    var tickReveal = false;
    window.addEventListener("scroll", function () {
      if (!tickReveal) {
        tickReveal = true;
        requestAnimationFrame(function () { revelarVisiveis(); tickReveal = false; });
      }
    }, { passive: true });
    window.addEventListener("resize", revelarVisiveis);
    /* Verificação periódica curta: cobre expansão de viewport sem resize */
    var checagens = 0;
    var intervalo = setInterval(function () {
      revelarVisiveis();
      if (!alvos.length || ++checagens > 40) clearInterval(intervalo);
    }, 700);
  }

  /* ---------- 4. Parallax sutil da palavra-fantasma ---------- */
  var fantasmas = document.querySelectorAll("[data-parallax]");
  if (!reduzMovimento && fantasmas.length) {
    var ticking = false;
    function moverFantasmas() {
      fantasmas.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        var progresso = (window.innerHeight - r.top) / (window.innerHeight + r.height);
        el.style.transform = "translateX(" + ((progresso - 0.5) * -56) + "px)";
      });
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(moverFantasmas); }
    }, { passive: true });
    moverFantasmas();
  }

  /* ---------- 5. Barra inferior mobile ----------
     Fica oculta enquanto os botões do hero estão na tela;
     aparece quando eles saem por cima, some ao voltar ao topo. */
  var barra = document.getElementById("barraMobile");
  var heroAcoes = document.getElementById("heroAcoes");
  if (barra && heroAcoes) {
    var linksBarra = barra.querySelectorAll("a");
    function atualizarBarra() {
      var mostrar = heroAcoes.getBoundingClientRect().bottom < 0;
      barra.classList.toggle("visivel", mostrar);
      barra.setAttribute("aria-hidden", String(!mostrar));
      linksBarra.forEach(function (a) { a.tabIndex = mostrar ? 0 : -1; });
    }
    var tickBarra = false;
    window.addEventListener("scroll", function () {
      if (!tickBarra) {
        tickBarra = true;
        requestAnimationFrame(function () { atualizarBarra(); tickBarra = false; });
      }
    }, { passive: true });
    window.addEventListener("resize", atualizarBarra);
    atualizarBarra();
  }

  /* ---------- 5b. Comparador antes/depois (arrastar a linha) ---------- */
  document.querySelectorAll("[data-comparador]").forEach(function (comp) {
    var controle = comp.querySelector(".comp-range");
    if (!controle) return;
    controle.addEventListener("input", function () {
      comp.style.setProperty("--pos", controle.value);
    });
  });

  /* ---------- 5c. Ampliar antes/depois (foto inteira) ---------- */
  var lightbox = document.getElementById("lightbox");
  if (lightbox && typeof lightbox.showModal === "function") {
    var lbImg = document.getElementById("lightboxImg");
    var lbLegenda = document.getElementById("lightboxLegenda");
    document.querySelectorAll("[data-ampliar]").forEach(function (botao) {
      botao.addEventListener("click", function () {
        lbImg.src = botao.getAttribute("data-ampliar");
        lbImg.alt = botao.getAttribute("data-alt") || "Foto de resultado ampliada";
        var ehPar = botao.getAttribute("data-par") === "1";
        document.getElementById("lightboxAntes").hidden = !ehPar;
        document.getElementById("lightboxDepois").hidden = !ehPar;
        lbLegenda.textContent = botao.getAttribute("data-legenda");
        lightbox.showModal();
      });
    });
    document.getElementById("lightboxFechar").addEventListener("click", function () { lightbox.close(); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.close(); });
  }

  /* ---------- 6. Formulário → WhatsApp ---------- */
  var form = document.getElementById("formAgendar");
  var nome = document.getElementById("campoNome");
  var interesse = document.getElementById("campoInteresse");
  var horario = document.getElementById("campoHorario");
  var previa = document.getElementById("previaMensagem");
  var erro = document.getElementById("formErro");

  function montarMensagem() {
    var n = nome.value.trim();
    var texto = "Olá, Clínica Maiara Lima! " +
      (n ? "Meu nome é " + n + ". " : "") +
      "Quero agendar uma avaliação — tenho interesse em: " + interesse.value + ".";
    if (horario.value.trim()) {
      texto += " Melhor horário para retorno: " + horario.value.trim() + ".";
    }
    return texto;
  }
  function atualizarPrevia() { previa.textContent = montarMensagem(); }
  [nome, interesse, horario].forEach(function (campo) {
    campo.addEventListener("input", atualizarPrevia);
    campo.addEventListener("change", atualizarPrevia);
  });
  atualizarPrevia();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!nome.value.trim()) {
      erro.hidden = false;
      nome.focus();
      return;
    }
    erro.hidden = true;
    window.open(
      "https://wa.me/5567998688976?text=" + encodeURIComponent(montarMensagem()),
      "_blank", "noopener"
    );
  });
})();

