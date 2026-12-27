/* ============================================================
   POUSADA PINDORAMA — script.js
   01 Cabeçalho + menu mobile
   02 Reveal ao rolar (IntersectionObserver, uma vez)
   03 Vídeos ambientes (loop mudo, pausa fora da tela)
   04 Galeria / lightbox (teclado: ← → Esc)
   05 Formulário de orçamento → WhatsApp
   Sem JavaScript, todo o conteúdo continua visível e os CTAs
   diretos de WhatsApp funcionam normalmente.
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 01 · Cabeçalho + menu mobile ---------- */
  var header = document.getElementById("header");
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");

  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    header.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  menuBtn.addEventListener("click", function () {
    setMenu(!header.classList.contains("menu-open"));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && header.classList.contains("menu-open")) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  /* ---------- 02 · Reveal ao rolar ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    /* Visível por padrão: só quem está abaixo da tela começa oculto
       para animar ao entrar; nada na tela depende de rolagem p/ aparecer. */
    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
        el.classList.add("pending");
      } else {
        el.classList.add("in");
      }
    });
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { revealIO.observe(el); });
    /* Rede de segurança: nada dentro da tela fica invisível. */
    setTimeout(function () {
      revealEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("in");
      });
    }, 1800);
  }

  /* ---------- 03 · Vídeos ambientes ---------- */
  /* Loop mudo sem controles; pausa fora da tela e com reduced-motion. */
  /* Só baixa o arquivo quando o vídeo se aproxima da tela (poster
     segura o visual até lá); toca mudo em loop só enquanto visível. */
  var videos = document.querySelectorAll("video.ambient");
  function loadVideo(v) {
    if (!v.getAttribute("src") && v.getAttribute("data-src")) {
      v.src = v.getAttribute("data-src");
    }
  }
  videos.forEach(function (v) {
    v.muted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
  });
  if (reduceMotion) {
    /* Sem movimento: fica só o poster, nenhum download de vídeo. */
  } else if ("IntersectionObserver" in window) {
    var videoIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting) {
          loadVideo(v);
          var p = v.play();
          if (p && p.catch) p.catch(function () { /* autoplay bloqueado: poster fica */ });
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.2, rootMargin: "300px 0px" });
    videos.forEach(function (v) { videoIO.observe(v); });
  } else {
    videos.forEach(function (v) { loadVideo(v); v.play().catch(function () {}); });
  }

  /* ---------- 04 · Galeria / lightbox ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll("#gallery .g-item"));
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var lbClose = document.getElementById("lbClose");
  var current = 0;
  var lastFocus = null;

  function show(i) {
    current = (i + items.length) % items.length;
    var img = items[current].querySelector("img");
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = img.alt;
  }
  function openLightbox(i) {
    lastFocus = document.activeElement;
    show(i);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  items.forEach(function (item, i) {
    item.addEventListener("click", function () { openLightbox(i); });
  });
  lbClose.addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", function () { show(current - 1); });
  document.getElementById("lbNext").addEventListener("click", function () { show(current + 1); });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  /* ---------- 05 · Formulário de orçamento → WhatsApp ---------- */
  var form = document.getElementById("quoteForm");
  var formError = document.getElementById("formError");
  var WHATSAPP = "5567999768883";

  /* Botões "Pedir orçamento duplo/triplo" já pré-selecionam o pacote */
  document.querySelectorAll("[data-plan]").forEach(function (link) {
    link.addEventListener("click", function () {
      form.elements.pacote.value = link.getAttribute("data-plan");
    });
  });

  function formatDate(value) {
    var parts = value.split("-");
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var nome = f.nome.value.trim();
    var chegada = f.chegada.value;
    var saida = f.saida.value;
    var pescadores = parseInt(f.pescadores.value, 10);

    var error = "";
    if (!nome) error = "Informe seu nome para a pousada saber com quem falar.";
    else if (!chegada || !saida) error = "Informe as datas de chegada e saída.";
    else if (saida <= chegada) error = "A data de saída precisa ser depois da chegada.";
    else if (!pescadores || pescadores < 1 || pescadores > 47)
      error = "Informe o número de pescadores (grupos de até 47).";

    if (error) {
      formError.textContent = error;
      formError.hidden = false;
      formError.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      return;
    }
    formError.hidden = true;

    var lines = [
      "Olá! Quero um orçamento da agenda 2027 da Pousada Pindorama.",
      "",
      "Nome: " + nome,
      "Chegada: " + formatDate(chegada),
      "Saída: " + formatDate(saida),
      "Pescadores: " + pescadores,
      "Pacote: " + f.pacote.value,
      "Grupo: " + f.grupo.value
    ];
    var obs = f.obs.value.trim();
    if (obs) lines.push("Observações: " + obs);

    window.open(
      "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")),
      "_blank",
      "noopener"
    );
  });
})();
