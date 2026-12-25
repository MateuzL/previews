/* ================================================================
   CLÍNICA MARISTELA ALBERTO — interações da página
   ----------------------------------------------------------------
   Índice:
     1. Procedimentos e preços (EDITE AQUI valores e descrições)
     2. Montagem dos cards + opções do formulário
     3. Abas por área e atalhos por queixa
     4. Menu mobile
     5. Comparador antes/depois
     6. Formulário → WhatsApp
     7. Reveal ao rolar (cascata) + sombra do cabeçalho
     8. Parallax sutil (hero, divisões, foto do Sobre) sem tremor
     9. Vídeos: tocam mudos em loop só quando visíveis
    10. Barra mobile: aparece só quando os botões do hero saem da tela
   ================================================================ */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  /* ---------- 1. Procedimentos e preços ----------
     Valores oficiais publicados na agenda online da clínica.
     Formato de cada item:
     [nome, descrição curta, preço, prefixo ("a partir de"/"cada"/""),
      foto, posição da foto (object-position), texto alternativo,
      "foto ilustrativa" quando a imagem NÃO é da clínica]          */
  var AGENDA = "https://online.maapp.com.br/clinicamaristelaalberto";
  var AREA_LABEL = { facial: "Facial", corporal: "Corporal", embelezamento: "Embelezamento" };
  var PROCEDURES = {
    facial: [
      ["Avaliação estética", "Consulta prévia dos injetáveis: análise individual e plano sob medida, com valor claro desde o início.", "R$ 100", "a partir de", "assets/proc-avaliacao.jpg", "50% 34%", "Maristela Alberto explicando um procedimento, responsável pela avaliação estética"],
      ["Preenchimento labial", "Ácido hialurônico para lábios com naturalidade, após avaliação individualizada.", "R$ 1.000", "a partir de", "assets/proc-labial.jpg", "50% 55%", "Close de lábios após preenchimento labial realizado na clínica"],
      ["Preenchimento de mento (queixo)", "Mento é o queixo: equilíbrio do perfil e do terço inferior do rosto, após avaliação.", "R$ 1.000", "a partir de", "assets/proc-mento.jpg", "68% 38%", "Perfil de cliente da clínica mostrando a região do mento, o queixo, e da mandíbula"],
      ["Preenchimentos faciais", "Malar, mandíbula, olheiras e outras regiões, conforme avaliação.", "R$ 1.000", "a partir de", "assets/proc-preenchimentos.jpg", "50% 46%", "Detalhe do rosto e dos lábios após preenchimento facial na clínica"],
      ["Toxina botulínica", "Suavização de linhas de expressão — terço superior ou rosto inteiro.", "R$ 900", "a partir de", "assets/proc-toxina.jpg", "50% 40%", "Foto ilustrativa realista de aplicação de toxina botulínica na testa", "foto ilustrativa"],
      ["Bioestimulador de colágeno", "Estímulo à produção de colágeno para firmeza e qualidade da pele.", "R$ 1.500", "a partir de", "assets/proc-bioestimulador.jpg", "50% 42%", "Foto ilustrativa realista de aplicação de bioestimulador de colágeno na mandíbula", "foto ilustrativa"],
      ["Limpeza de pele premium", "Limpeza profunda com protocolo premium da clínica.", "R$ 250", "", "assets/proc-limpeza.jpg", "54% 44%", "Limpeza de pele premium sendo realizada na clínica"],
      ["Dermaplaning · Pele Glow", "Renovação e luminosidade para a pele.", "R$ 120", "", "assets/proc-dermaplaning.jpg", "50% 32%", "Dermaplaning sendo realizado na clínica, com a lâmina sobre a pele do rosto"],
      ["Microagulhamento", "Estímulo de renovação da pele, conforme avaliação.", "R$ 250", "a partir de", "assets/proc-microagulhamento.jpg", "50% 44%", "Foto ilustrativa realista de microagulhamento com dermapen no rosto", "foto ilustrativa"],
      ["Skinbooster", "Hidratação profunda e viço para a pele.", "R$ 350", "a partir de", "assets/proc-skinbooster.jpg", "50% 44%", "Foto ilustrativa realista de aplicação de skinbooster na bochecha", "foto ilustrativa"]
    ],
    corporal: [
      ["Drenagem linfática", "Leveza e bem-estar, um dos cuidados mais elogiados pelas clientes.", "R$ 110", "", "assets/proc-drenagem.jpg", "50% 36%", "Profissional da clínica durante atendimento de drenagem linfática"],
      ["Massagem relaxante", "Uma hora para desacelerar e cuidar do corpo.", "R$ 110", "", "assets/proc-massagem.jpg", "54% 46%", "Massagem relaxante sendo realizada na clínica"],
      ["PEIM · secagem de vasinhos", "Tratamento de microvasos com avaliação prévia.", "R$ 250", "a partir de", "assets/proc-peim.jpg", "46% 48%", "Aplicação em microvasos da perna durante o PEIM na clínica"],
      ["Lipo injetável", "Para gordura localizada, com avaliação e histórico de saúde. Funciona, mas não faz milagre sozinha.", "sob avaliação", "", "assets/proc-lipo.jpg", "50% 48%", "Aplicação de lipo injetável no abdômen na clínica"]
    ],
    embelezamento: [
      ["Design de sobrancelhas", "Desenho sob medida para o seu rosto. Com henna ou coloração, consulte valores.", "R$ 40", "", "assets/proc-sobrancelhas.jpg", "50% 42%", "Foto ilustrativa realista de design de sobrancelhas com escovinha", "foto ilustrativa"],
      ["Manicure / pedicure", "Cuidado completo para mãos e pés. Combo mãos + pés: R$ 75.", "R$ 38", "cada", "assets/proc-manicure.jpg", "50% 46%", "Foto ilustrativa realista de manicure com esmalte rosé", "foto ilustrativa"],
      ["Unhas em gel", "Alongamento em gel com acabamento caprichado.", "R$ 130", "", "assets/proc-unhas-gel.jpg", "50% 48%", "Foto ilustrativa realista de unhas em gel na cabine de luz", "foto ilustrativa"],
      ["Esmaltação em gel", "Cor e brilho duradouros para as unhas.", "R$ 60", "", "assets/proc-esmaltacao.jpg", "50% 46%", "Foto ilustrativa realista de esmaltação em gel verde-petróleo", "foto ilustrativa"],
      ["Spa das mãos / spa dos pés", "Plástica dos pés e hidratação profunda.", "R$ 40", "cada", "assets/proc-spa-pes.jpg", "50% 46%", "Plástica dos pés sendo realizada na clínica"],
      ["Depilação", "Do buço à perna inteira, conforme a região.", "R$ 15 a R$ 70", "", "assets/proc-depilacao.jpg", "56% 50%", "Foto ilustrativa realista de depilação com cera na perna", "foto ilustrativa"]
    ]
  };

  /* ---------- 2. Cards + opções do formulário ---------- */
  var plist = document.getElementById("plist");
  var fProc = document.getElementById("fProc");

  Object.keys(PROCEDURES).forEach(function (area) {
    var group = document.createElement("optgroup");
    group.label = AREA_LABEL[area];

    PROCEDURES[area].forEach(function (p) {
      var li = document.createElement("li");
      li.className = "pcard";
      li.setAttribute("data-area", area);
      var price = p[3] ? "<small>" + p[3] + "</small>" + p[2] : p[2];
      var chip = AREA_LABEL[area] + (p[7] ? " · Foto ilustrativa" : "");
      li.innerHTML =
        '<div class="pimg"><img src="' + p[4] + '" alt="' + p[6] + '" loading="' + (area === "facial" ? "eager" : "lazy") + '" decoding="async" style="object-position:' + p[5] + '">' +
        '<span class="pchip">' + chip + "</span></div>" +
        '<div class="pbody"><span class="pname">' + p[0] + '</span>' +
        '<span class="pnote">' + p[1] + "</span>" +
        '<div class="prow"><div class="pprice">' + price + "</div>" +
        '<a class="book" href="' + AGENDA + '" target="_blank" rel="noopener" aria-label="Agendar ' + p[0] + ' na agenda online">Agendar</a></div></div>';
      plist.appendChild(li);

      var opt = document.createElement("option");
      opt.value = p[0] + " (" + (p[3] ? p[3] + " " : "") + p[2] + ")";
      opt.textContent = p[0] + " — " + (p[3] ? p[3] + " " : "") + p[2];
      group.appendChild(opt);
    });

    fProc.appendChild(group);
  });

  /* ---------- 3. Abas por área e atalhos por queixa ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tabs button"));

  function selectTab(area, focusTab) {
    tabs.forEach(function (b) {
      var on = b.getAttribute("data-tab") === area;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      if (on && focusTab) b.focus();
    });
    plist.setAttribute("aria-labelledby", "tab-" + area);
    var i = 0;
    plist.querySelectorAll(".pcard").forEach(function (li) {
      var show = li.getAttribute("data-area") === area;
      li.classList.remove("show");
      if (show) {
        li.style.setProperty("--d", Math.min(i, 8) * 0.07 + "s");
        i++;
        void li.offsetWidth; /* reinicia a cascata de entrada */
        li.classList.add("show");
      }
    });
  }

  tabs.forEach(function (b, idx) {
    b.addEventListener("click", function () { selectTab(b.getAttribute("data-tab")); });
    /* Setas do teclado navegam entre as abas (padrão ARIA) */
    b.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); selectTab(next.getAttribute("data-tab"), true); }
    });
  });

  document.querySelectorAll(".concerns button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".concerns button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      selectTab(b.getAttribute("data-tab"));
    });
  });

  document.querySelectorAll("[data-goto-tab]").forEach(function (a) {
    a.addEventListener("click", function () { selectTab(a.getAttribute("data-goto-tab")); });
  });

  selectTab("facial");

  /* ---------- 4. Menu mobile ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");

  function setMenu(open) {
    mobileMenu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }
  menuBtn.addEventListener("click", function () {
    setMenu(!mobileMenu.classList.contains("open"));
  });
  mobileMenu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  /* ---------- 5. Comparador antes/depois ---------- */
  document.querySelectorAll(".ba").forEach(function (box) {
    var range = box.querySelector(".ba-range");
    var touched = false;
    range.addEventListener("input", function () {
      touched = true;
      box.style.setProperty("--pos", range.value + "%");
    });
    /* Ao entrar na tela, o controle desliza uma vez para mostrar
       que dá para arrastar — e para na hora se a pessoa tocar. */
    if (!reducedMotion && "IntersectionObserver" in window) {
      var bio = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        bio.disconnect();
        var start = null;
        function step(ts) {
          if (touched) return;
          if (!start) start = ts;
          var t = Math.min((ts - start) / 1900, 1);
          var pos = 50 + Math.sin(t * Math.PI * 2) * 17 * (1 - t);
          range.value = pos;
          box.style.setProperty("--pos", pos + "%");
          if (t < 1) requestAnimationFrame(step);
          else { range.value = 50; box.style.setProperty("--pos", "50%"); }
        }
        requestAnimationFrame(step);
      }, { threshold: 0.45 });
      bio.observe(box);
    }
  });

  /* ---------- 6. Formulário → WhatsApp ---------- */
  var form = document.getElementById("bookForm");
  var formError = document.getElementById("formError");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("fName").value.trim();
    var proc = fProc.value;
    var when = document.getElementById("fWhen").value.trim();
    var msg = document.getElementById("fMsg").value.trim();

    if (!name || !proc) {
      formError.hidden = false;
      (!name ? document.getElementById("fName") : fProc).focus();
      return;
    }
    formError.hidden = true;

    var lines = [
      "Olá! Meu nome é " + name + ".",
      "Quero agendar: " + proc + "."
    ];
    if (when) lines.push("Preferência de dia/horário: " + when + ".");
    if (msg) lines.push(msg);
    lines.push("Vim pela página da clínica.");

    window.open(
      "https://wa.me/5567996129849?text=" + encodeURIComponent(lines.join("\n")),
      "_blank", "noopener"
    );
  });

  /* ---------- 7. Reveal ao rolar + cabeçalho ----------
     Cada elemento entra quando chega à tela, com cascata entre
     irmãos (--rd). Nada de revelar tudo por tempo: a animação
     acontece na rolagem, desktop e mobile. */
  var revealEls = document.querySelectorAll(".rv, .rv-img, .chapter");
  revealEls.forEach(function (el) {
    var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) {
      return c.classList && (c.classList.contains("rv") || c.classList.contains("rv-img"));
    });
    var idx = sibs.indexOf(el);
    if (idx > 0) el.style.setProperty("--rd", Math.min(idx, 5) * 0.11 + "s");
  });
  if ("IntersectionObserver" in window) {
    var pending = Array.prototype.slice.call(revealEls);
    function reveal(el) {
      el.classList.add("in");
      var i = pending.indexOf(el);
      if (i >= 0) pending.splice(i, 1);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { reveal(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px 12% 0px" });
    pending.slice().forEach(function (el) { io.observe(el); });
    /* Rede de segurança por posição (não por tempo): revela o que já
       passou da tela — salto por âncora, rolagem rápida ou falha do
       observador — sem antecipar a animação de quem ainda vai rolar. */
    var checkQueued = false;
    function revealCheck() {
      checkQueued = false;
      var limit = window.innerHeight * 0.94;
      pending.slice().forEach(function (el) {
        if (el.getBoundingClientRect().top < limit) { reveal(el); io.unobserve(el); }
      });
    }
    function queueCheck() {
      if (!checkQueued) { checkQueued = true; requestAnimationFrame(revealCheck); }
    }
    window.addEventListener("scroll", queueCheck, { passive: true });
    window.addEventListener("resize", queueCheck);
    window.addEventListener("hashchange", function () { setTimeout(queueCheck, 60); });
    queueCheck();
    /* Vigia: se algo que já está na tela não revelou em ~1,2s
       (observador falhou, aba em segundo plano etc.), revela na
       marra. Quem ainda está abaixo da dobra segue esperando a
       rolagem, para a animação acontecer ao rolar. */
    setTimeout(revealCheck, 1200);
    setTimeout(revealCheck, 3000);
  }

  var header = document.getElementById("siteHeader");
  function onScrollHeader() {
    header.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- 8. Parallax sutil, sem tremor ----------
     Deslocamentos pequenos (máx. ~18px) suavizados por lerp em
     requestAnimationFrame: a foto acompanha a rolagem com atraso
     macio, nunca vibrando. Desligado com movimento reduzido. */
  if (!reducedMotion) {
    var pxItems = [];
    var heroImg = document.querySelector(".hero-arch img");
    if (heroImg) pxItems.push({ el: heroImg, varName: "--py", amp: 12, cur: 0 });
    document.querySelectorAll("[data-parallax]").forEach(function (el) {
      pxItems.push({ el: el, varName: "--py", amp: parseFloat(el.getAttribute("data-parallax")) || 12, cur: 0 });
    });
    document.querySelectorAll(".chapter").forEach(function (el) {
      pxItems.push({ el: el, varName: "--px", amp: 20, cur: 0, horizontal: true });
    });
    var pxRunning = false;
    function pxFrame() {
      var vh = window.innerHeight;
      var moving = false;
      pxItems.forEach(function (it) {
        var r = it.el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        var progress = (r.top + r.height / 2 - vh / 2) / vh; /* -0.5..0.5 no centro */
        var target = Math.max(-1, Math.min(1, progress)) * -it.amp;
        it.cur += (target - it.cur) * 0.08; /* lerp = movimento macio */
        if (Math.abs(target - it.cur) > 0.05) moving = true;
        it.el.style.setProperty(it.varName, it.cur.toFixed(2) + "px");
      });
      if (moving) requestAnimationFrame(pxFrame);
      else pxRunning = false;
    }
    function pxKick() {
      if (!pxRunning) { pxRunning = true; requestAnimationFrame(pxFrame); }
    }
    window.addEventListener("scroll", pxKick, { passive: true });
    window.addEventListener("resize", pxKick);
    pxKick();
  }

  /* ---------- 9. Vídeos mudos em loop, só quando visíveis ----------
     O HTML traz preload="none" + data-src: nenhum byte de vídeo
     baixa até o card chegar perto da tela. Aí o arquivo entra,
     toca mudo em loop enquanto estiver visível e pausa ao sair
     da tela ou trocar de aba. Os controls do HTML são só reserva
     para navegador sem JS; aqui eles saem. */
  var videos = document.querySelectorAll(".video-frame video");
  videos.forEach(function (v) {
    v.muted = true; /* propriedade, não só atributo: Safari exige */
    v.removeAttribute("controls");
  });
  if (!reducedMotion && "IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting) {
          if (!v.src && v.getAttribute("data-src")) {
            v.src = v.getAttribute("data-src");
            v.load();
          }
          var play = v.play();
          if (play && play.catch) play.catch(function () { /* poster permanece */ });
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.25, rootMargin: "240px 0px" });
    videos.forEach(function (v) { vio.observe(v); });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) videos.forEach(function (v) { v.pause(); });
    });
  }
  /* Movimento reduzido ou sem IntersectionObserver: fica o poster,
     e a pessoa toca se quiser (controls de volta). */
  if (reducedMotion || !("IntersectionObserver" in window)) {
    videos.forEach(function (v) {
      if (!v.src && v.getAttribute("data-src")) v.src = v.getAttribute("data-src");
      v.setAttribute("controls", "");
    });
  }

  /* ---------- 10. Barra mobile sem duplicar o hero ----------
     Na abertura, quem chama para agendar são os botões do hero; a
     barra inferior só desliza para dentro quando eles saem da tela
     (passam por baixo do cabeçalho fixo) e some de novo ao voltar
     ao topo. Oculta, ela fica fora do teclado e do leitor de tela
     (inert + aria-hidden, além do visibility no CSS). Se o foco
     estiver dentro dela, ela espera o foco sair para sumir. */
  var mobileBar = document.getElementById("mobileBar");
  var heroCtas = document.getElementById("heroCtas");
  if (mobileBar && heroCtas) {
    var heroAbove = false; /* botões do hero já passaram do topo? */

    function syncMobileBar() {
      var show = heroAbove || mobileBar.contains(document.activeElement);
      mobileBar.classList.toggle("is-visible", show);
      if (show) mobileBar.removeAttribute("inert");
      else mobileBar.setAttribute("inert", "");
      mobileBar.setAttribute("aria-hidden", show ? "false" : "true");
    }

    if ("IntersectionObserver" in window) {
      /* rootMargin desconta o cabeçalho fixo: "saiu da tela" é
         quando os botões somem por baixo dele. */
      var headerH = header ? header.offsetHeight : 76;
      var mbarIo = new IntersectionObserver(function (entries) {
        var entry = entries[0];
        heroAbove = !entry.isIntersecting &&
          entry.boundingClientRect.bottom <= headerH + 1;
        syncMobileBar();
      }, { rootMargin: "-" + headerH + "px 0px 0px 0px", threshold: 0 });
      mbarIo.observe(heroCtas);
    } else {
      /* Navegador antigo sem IntersectionObserver: mesma regra,
         conferida na rolagem. */
      var checkHero = function () {
        var limit = header ? header.offsetHeight : 76;
        heroAbove = heroCtas.getBoundingClientRect().bottom <= limit;
        syncMobileBar();
      };
      window.addEventListener("scroll", checkHero, { passive: true });
      window.addEventListener("resize", checkHero);
      checkHero();
    }

    mobileBar.addEventListener("focusout", function () {
      setTimeout(syncMobileBar, 0);
    });
    syncMobileBar();
  }
})();
