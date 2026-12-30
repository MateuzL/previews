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
  /* Conteúdo visível por padrão: nenhum elemento nasce escondido.
     Ao entrar na tela, cada alvo ganha só a animação de entrada
     (Web Animations). Sem JS, sem observador ou com movimento
     reduzido, a página aparece inteira do mesmo jeito. */
  var semMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)").matches;

  /* Abertura suave (menu, acordeão, FAQ): altura + fade via Web
     Animations; sem movimento reduzido nem suporte, abre direto. */
  function animarAbertura(el) {
    if (semMovimento || !el.animate) return;
    var altura = el.scrollHeight;
    el.style.overflow = "hidden";
    var anim = el.animate(
      [{ height: "0px", opacity: "0" },
       { height: altura + "px", opacity: "1" }],
      { duration: 420, easing: "cubic-bezier(.2,.65,.2,1)" });
    anim.onfinish = anim.oncancel = function () { el.style.overflow = ""; };
  }
  if (!semMovimento && "IntersectionObserver" in window &&
      document.body.animate) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        var el = entrada.target;
        observador.unobserve(el);
        var atraso = parseFloat(
          getComputedStyle(el).getPropertyValue("--d")) * 1000 || 0;
        /* Só transform: o conteúdo fica visível durante toda a
           animação (sem fase de opacity/clip escondendo foto/texto). */
        if (el.classList.contains("reveal-img")) {
          el.animate(
            [{ transform: "translateY(26px)" },
             { transform: "translateY(0)" }],
            { duration: 1000, delay: atraso, easing: "cubic-bezier(.2,.65,.2,1)", fill: "backwards" });
          var foto = el.querySelector("img");
          if (foto) foto.animate(
            [{ transform: "scale(1.06)" }, { transform: "scale(1)" }],
            { duration: 1300, delay: atraso, easing: "cubic-bezier(.2,.65,.2,1)", fill: "backwards" });
        } else {
          el.animate(
            [{ transform: "translateY(30px)" },
             { transform: "translateY(0)" }],
            { duration: 850, delay: atraso, easing: "cubic-bezier(.2,.65,.2,1)", fill: "backwards" });
        }
      });
    }, { rootMargin: "0px 0px 12% 0px" }); /* dispara um pouco antes de entrar */
    document.querySelectorAll(".reveal, .reveal-img").forEach(function (el) {
      observador.observe(el);
    });
  }

  /* Pré-carga antecipada das fotos lazy: começa a baixar ~900px antes
     de entrar na tela, para a foto já estar pronta ao rolar (o lazy
     nativo varia por navegador e pode deixar caixa vazia no mobile). */
  if ("IntersectionObserver" in window) {
    var vigiaFotos = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        var img = entrada.target;
        vigiaFotos.unobserve(img);
        if (!img.complete) { var pre = new Image(); pre.src = img.src; }
      });
    }, { rootMargin: "900px 0px" });
    document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
      vigiaFotos.observe(img);
    });
  }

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
    if (abrir) animarAbertura(menuMobile);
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
  /* As fotos dos itens fechados são lazy e ficam em contêiner oculto:
     pré-carrega quando a seção se aproxima, para abrir já com a foto
     na tela (sem caixa vazia esperando a rede no mobile). */
  var secaoEsp = document.getElementById("especialidades");
  function precarregarEspecialidades() {
    secaoEsp.querySelectorAll(".indice-corpo img").forEach(function (img) {
      if (!img.complete) { var pre = new Image(); pre.src = img.src; }
    });
  }
  if ("IntersectionObserver" in window) {
    var vigiaEsp = new IntersectionObserver(function (entradas) {
      if (entradas[0].isIntersecting) {
        precarregarEspecialidades();
        vigiaEsp.disconnect();
      }
    }, { rootMargin: "700px 0px" });
    vigiaEsp.observe(secaoEsp);
  }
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
      if (abrir) animarAbertura(corpo);
      cab.setAttribute("aria-expanded", String(abrir));
      sinal.textContent = abrir ? "−" : "+";
    });
  });

  /* ---------- 03b · FAQ com abertura suave ---------- */
  document.querySelectorAll(".faq details").forEach(function (det) {
    det.querySelector("summary").addEventListener("click", function () {
      if (!det.open) {
        var corpo = det.querySelector("p");
        requestAnimationFrame(function () { animarAbertura(corpo); });
      }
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
