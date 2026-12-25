/* ============================================================
   Joicetur — Pantanal Sul · comportamento da página
   ------------------------------------------------------------
   Módulos: 01 cabeçalho · 02 menu mobile · 03 reveal no scroll
   04 vídeos em loop · 05 carrossel do Anzol Rosa
   06 contadores da hero · 07 formulário → WhatsApp
   Sem parallax na hero: o vídeo fica estável, sem tremor.
   ============================================================ */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 01 · Cabeçalho sólido ao rolar */
  var header = document.getElementById("topo");
  function onScroll() {
    header.classList.toggle("solid", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 02 · Menu mobile (abre/fecha, fecha ao tocar num link ou com Escape) */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");

  function setMenu(open) {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    burger.textContent = open ? "✕" : "☰";
  }
  burger.addEventListener("click", function () {
    setMenu(!menu.classList.contains("open"));
  });
  menu.addEventListener("click", function (event) {
    if (event.target.tagName === "A") setMenu(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      burger.focus();
    }
  });

  /* 03 · Reveal suave ao rolar — uma vez, sem tremor.
     O conteúdo já nasce visível no CSS; aqui só animamos a entrada. */
  var revealEls = document.querySelectorAll(".rv:not(.in)");
  if ("IntersectionObserver" in window && !reducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* 04 · Vídeos ambientes: loop mudo, sem player, pausam fora da tela.
     Com prefers-reduced-motion, ficam parados no poster. */
  var videos = document.querySelectorAll("video");
  function tryPlay(video) {
    video.muted = true;
    var promise = video.play();
    if (promise) promise.catch(function () {});
  }
  videos.forEach(function (video) {
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    if (reducedMotion) {
      video.removeAttribute("autoplay");
      video.pause();
    }
  });
  if (!reducedMotion && "IntersectionObserver" in window) {
    var videoObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) tryPlay(entry.target);
          else entry.target.pause();
        });
      },
      { threshold: 0.12 }
    );
    videos.forEach(function (video) {
      videoObserver.observe(video);
    });
  }

  /* 05 · Carrossel estilo Instagram: arrastar, setas, bolinhas e teclado */
  document.querySelectorAll("[data-carousel]").forEach(function (box) {
    var track = box.querySelector(".ig-track");
    var slides = track.children.length;
    var post = box.closest(".ig-post");
    var dots = post.querySelectorAll(".ig-dots-nav button");
    var count = box.querySelector(".ig-count");
    var current = 0;

    function go(index) {
      current = Math.max(0, Math.min(slides - 1, index));
      track.style.transform = "translateX(-" + current * 100 + "%)";
      dots.forEach(function (dot, i) {
        dot.classList.toggle("on", i === current);
      });
      if (count) count.textContent = current + 1 + "/" + slides;
    }

    box.querySelector(".ig-nav.prev").addEventListener("click", function () {
      go(current - 1);
    });
    box.querySelector(".ig-nav.next").addEventListener("click", function () {
      go(current + 1);
    });
    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        go(i);
      });
    });

    var startX = null;
    track.addEventListener("pointerdown", function (event) {
      startX = event.clientX;
    });
    track.addEventListener("pointerup", function (event) {
      if (startX === null) return;
      var dx = event.clientX - startX;
      startX = null;
      if (dx < -40) go(current + 1);
      else if (dx > 40) go(current - 1);
    });
    track.addEventListener("pointercancel", function () {
      startX = null;
    });
    track.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") go(current + 1);
      if (event.key === "ArrowLeft") go(current - 1);
    });

    go(0);
  });

  /* 06 · Contadores da hero (valor final já está no HTML) */
  if (!reducedMotion) {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var start = null;
      function step(timestamp) {
        if (!start) start = timestamp;
        var progress = Math.min((timestamp - start) / 1500, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* 07 · Formulário → WhatsApp da Joicetur, mensagem já montada */
  document.getElementById("wa-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var nome = document.getElementById("f-nome").value.trim();
    var interesse = document.getElementById("f-interesse").value;
    var pessoas = document.getElementById("f-pessoas").value;
    var quando = document.getElementById("f-quando").value.trim();
    var mensagem = document.getElementById("f-msg").value.trim();

    var linhas = ["Olá, Joicetur! Quero montar minha viagem ao Pantanal.", ""];
    if (nome) linhas.push("Nome: " + nome);
    linhas.push("Interesse: " + interesse);
    linhas.push("Pessoas: " + pessoas);
    if (quando) linhas.push("Quando: " + quando);
    if (mensagem) linhas.push("Mensagem: " + mensagem);

    window.open(
      "https://wa.me/5567999120265?text=" + encodeURIComponent(linhas.join("\n")),
      "_blank"
    );
  });
})();
