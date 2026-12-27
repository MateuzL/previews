/* ============================================================
   GSolar Energia Solar — interações
   ------------------------------------------------------------
   Módulos:
   1. Cabeçalho (fundo ao rolar)
   2. Reveal ao rolar + divisores de capítulo
   3. Contador do hero (+300 instalações)
   4. Simulador de orçamento → WhatsApp
   5. Galeria (lightbox com teclado e swipe)
   6. Menu mobile (hambúrguer das seções)
   7. Barra inferior mobile (só após os botões do hero)
   Sem JavaScript, todo o conteúdo continua visível e os
   links de WhatsApp funcionam normalmente.
   ============================================================ */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Cabeçalho ---------- */
  var header = document.getElementById("header");
  function onScrollHeader() {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- 2. Reveal ao rolar ----------
     Só elementos abaixo da dobra ganham o estado inicial (.pre),
     para nada piscar nem ficar escondido se o observer falhar. */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var pending = [];
    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
        el.classList.add("pre");
        pending.push(el);
      } else {
        el.classList.add("in");
      }
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    pending.forEach(function (el) { io.observe(el); });

    /* Reserva no scroll: revela o que já entrou na tela mesmo
       se o observer falhar (desktop e mobile). */
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        pending.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.94 && r.bottom > 0) {
            el.classList.add("in");
            io.unobserve(el);
          }
        });
      });
    }, { passive: true });

    /* Reserva: se algo continuar escondido já dentro da tela, revela. */
    setTimeout(function () {
      pending.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("in");
        }
      });
    }, 3500);
  }

  /* ---------- 3. Contador do hero ---------- */
  var counter = document.querySelector(".count");
  if (counter && !reduced) {
    var target = parseInt(counter.getAttribute("data-count"), 10) || 0;
    var started = null;
    counter.textContent = "0";
    function tick(ts) {
      if (!started) started = ts;
      var p = Math.min((ts - started) / 1400, 1);
      counter.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- 4. Simulador → WhatsApp ---------- */
  var tipo = "casa";
  var btnCasa = document.getElementById("tipoCasa");
  var btnEmpresa = document.getElementById("tipoEmpresa");
  var range = document.getElementById("contaRange");
  var num = document.getElementById("contaNum");
  var cidade = document.getElementById("cidade");
  var nome = document.getElementById("nome");
  var preview = document.getElementById("previewText");
  var send = document.getElementById("sendBtn");

  function fmt(v) { return v.toLocaleString("pt-BR"); }

  function update() {
    var valor = Math.max(0, parseInt(num.value, 10) || 0);
    var onde = tipo === "casa" ? "minha casa" : "minha empresa";
    var msg = "Olá, GSolar! Quero um orçamento de energia solar para " + onde +
      " em " + cidade.value + ". Minha conta de luz média é de R$ " + fmt(valor) + " por mês.";
    var n = nome.value.trim();
    if (n) msg += " Meu nome é " + n + ".";
    msg += " Pode me passar as condições?";
    preview.textContent = msg;
    send.href = "https://wa.me/5567998871340?text=" + encodeURIComponent(msg);
  }

  function setTipo(t) {
    tipo = t;
    btnCasa.setAttribute("aria-pressed", t === "casa" ? "true" : "false");
    btnEmpresa.setAttribute("aria-pressed", t === "empresa" ? "true" : "false");
    update();
  }

  btnCasa.addEventListener("click", function () { setTipo("casa"); });
  btnEmpresa.addEventListener("click", function () { setTipo("empresa"); });
  range.addEventListener("input", function () { num.value = range.value; update(); });
  num.addEventListener("input", function () {
    var v = parseInt(num.value, 10) || 0;
    range.value = Math.min(5000, Math.max(150, v));
    update();
  });
  cidade.addEventListener("change", update);
  nome.addEventListener("input", update);
  update();

  /* Links "Simular para minha casa/empresa" já deixam o tipo escolhido. */
  Array.prototype.forEach.call(document.querySelectorAll("[data-tipo]"), function (link) {
    link.addEventListener("click", function () { setTipo(link.getAttribute("data-tipo")); });
  });

  /* ---------- 5. Galeria / lightbox ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll(".gal-item"));
  var lb = document.getElementById("lightbox");
  if (items.length && lb) {
    var img = document.getElementById("lbImg");
    var title = document.getElementById("lbTitle");
    var desc = document.getElementById("lbDesc");
    var count = document.getElementById("lbCount");
    var btnClose = document.getElementById("lbClose");
    var btnPrev = document.getElementById("lbPrev");
    var btnNext = document.getElementById("lbNext");
    var idx = 0;
    var lastFocus = null;
    var touchX = null;

    function show(i) {
      idx = (i + items.length) % items.length;
      var item = items[idx];
      var thumb = item.querySelector("img");
      /* Se a foto cheia falhar, mostra a miniatura já carregada
         em vez de deixar o lightbox vazio. */
      img.onerror = function () {
        img.onerror = null;
        if (thumb && thumb.src) img.src = thumb.src;
      };
      img.src = item.getAttribute("data-full");
      img.alt = thumb ? thumb.alt : "";
      title.textContent = item.getAttribute("data-title") || "";
      desc.textContent = item.getAttribute("data-desc") || "";
      count.textContent = (idx + 1) + " / " + items.length;
      /* Reinicia a animação de entrada a cada foto. */
      var fig = lb.querySelector(".lb-fig");
      fig.style.animation = "none";
      void fig.offsetWidth;
      fig.style.animation = "";
    }

    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      btnClose.focus();
    }

    function close() {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    items.forEach(function (item, i) {
      item.addEventListener("click", function () { open(i); });
    });
    btnClose.addEventListener("click", close);
    btnPrev.addEventListener("click", function () { show(idx - 1); });
    btnNext.addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });

    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(idx - 1);
      else if (e.key === "ArrowRight") show(idx + 1);
      else if (e.key === "Tab") {
        /* Mantém o foco dentro do lightbox. */
        var focusables = [btnClose, btnPrev, btnNext];
        var pos = focusables.indexOf(document.activeElement);
        e.preventDefault();
        if (e.shiftKey) {
          focusables[(pos <= 0 ? focusables.length : pos) - 1].focus();
        } else {
          focusables[(pos + 1) % focusables.length].focus();
        }
      }
    });

    lb.addEventListener("touchstart", function (e) {
      touchX = e.changedTouches[0].clientX;
    }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 48) show(idx + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });
  }

  /* ---------- 6. Menu mobile ----------
     Hambúrguer acessível: aria-expanded/controls, fecha ao tocar
     num link, fora do menu ou com Esc (devolvendo o foco). */
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  if (menuBtn && mobileMenu) {
    var setMenu = function (open) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      mobileMenu.hidden = !open;
      header.classList.toggle("menu-open", open);
    };
    var menuIsOpen = function () {
      return menuBtn.getAttribute("aria-expanded") === "true";
    };

    menuBtn.addEventListener("click", function () { setMenu(!menuIsOpen()); });
    Array.prototype.forEach.call(mobileMenu.querySelectorAll("a"), function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("click", function (e) {
      if (menuIsOpen() && !header.contains(e.target)) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuIsOpen()) {
        setMenu(false);
        menuBtn.focus();
      }
    });
    /* Ao virar desktop, o menu mobile sai de cena fechado. */
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1080 && menuIsOpen()) setMenu(false);
    });
  }

  /* ---------- 7. Barra inferior mobile ----------
     No início fica só o botão de orçamento do hero. A barra
     (Simular / Orçamento no WhatsApp) aparece quando os botões
     do hero já saíram por cima da tela — e some ao voltar. */
  var bottomBar = document.getElementById("bottomBar");
  var heroCtas = document.getElementById("heroCtas");
  if (bottomBar && heroCtas) {
    var syncBottomBar = function () {
      /* "Passou do hero" = botões acima da área visível. Se ainda
         estão abaixo da dobra (tela baixa), a barra não aparece. */
      var past = heroCtas.getBoundingClientRect().bottom < 72;
      bottomBar.classList.toggle("show", past);
    };
    if ("IntersectionObserver" in window) {
      var ctaIo = new IntersectionObserver(syncBottomBar, { threshold: 0 });
      ctaIo.observe(heroCtas);
    }
    /* Reserva no scroll cobre também o retorno ao topo. */
    var barTicking = false;
    window.addEventListener("scroll", function () {
      if (barTicking) return;
      barTicking = true;
      requestAnimationFrame(function () {
        barTicking = false;
        syncBottomBar();
      });
    }, { passive: true });
    syncBottomBar();
  }
})();
