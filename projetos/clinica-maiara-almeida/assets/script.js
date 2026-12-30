/* ================================================================
   assets/script.js — comportamento da página, módulos pequenos:
   1 menu mobile · 2 cabeçalho/progresso · 3 foto dos procedimentos
   4 formulário → WhatsApp · 5 vídeos · 6 reveal no scroll · 7 parallax
   8 barra mobile (agendar/WhatsApp só após os botões do hero)
   9 menu completo: item ativo ao rolar (desktop e mobile)
   Sem JS a página continua legível e o formulário abre o WhatsApp
   com mensagem genérica.
   ================================================================ */
(function () {
  'use strict';

  var CONFIG = {
    whatsapp: '5567998285784', // trocar aqui E nos links wa.me do HTML
    // Legendas da coluna visual dos procedimentos, na ordem do data-img
    procCaptions: ['Estética facial', 'Lábios & micropigmentação', 'Corporal & massagem', 'Unhas']
  };

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- 1 · Menu mobile ---------- */
  function initMenu() {
    var burger = $('#burger');
    var menu = $('#mmenu');
    if (!burger || !menu) return;

    function setMenu(open) {
      menu.classList.toggle('open', open);
      menu.inert = !open;
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        var first = menu.querySelector('a');
        if (first) first.focus({ preventScroll: true });
      }
    }
    function isOpen() { return menu.classList.contains('open'); }

    burger.addEventListener('click', function () { setMenu(!isOpen()); });
    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') { setMenu(false); burger.focus(); return; }
      if (e.key === 'Tab') { // mantém o foco dentro do menu aberto
        var focusables = [burger].concat($$('a', menu));
        var i = focusables.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); focusables[focusables.length - 1].focus(); }
        else if (!e.shiftKey && i === focusables.length - 1) { e.preventDefault(); focusables[0].focus(); }
      }
    });
  }

  /* ---------- 2 · Cabeçalho e barra de progresso ---------- */
  var header = $('header');
  var progress = $('#progress');

  function updateChrome() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }
  }

  /* ---------- 3 · Foto dos procedimentos (desktop) ----------
     Hover, foco ou abertura de uma categoria troca a mídia da coluna
     visual. A ordem das mídias em .proc-photo segue o data-img. */
  function initProcedures() {
    var medias = $$('.proc-photo img, .proc-photo video, .proc-photo .proc-ph');
    var caption = $('#procCap');
    if (!medias.length) return;

    function showMedia(index) {
      medias.forEach(function (media, j) {
        var active = index === j;
        media.classList.toggle('on', active);
        if (media.tagName === 'VIDEO') {
          if (active && !reducedMotion) playSafe(media);
          else media.pause();
        }
      });
      if (caption && caption.textContent !== CONFIG.procCaptions[index]) {
        caption.textContent = CONFIG.procCaptions[index];
        caption.classList.remove('swap');
        void caption.offsetWidth; // reinicia a animação da legenda
        caption.classList.add('swap');
      }
    }

    $$('details.proc').forEach(function (item) {
      var index = Number(item.getAttribute('data-img'));
      var summary = item.querySelector('summary');
      summary.addEventListener('mouseenter', function () { showMedia(index); });
      summary.addEventListener('focus', function () { showMedia(index); });
      item.addEventListener('toggle', function () { if (item.open) showMedia(index); });
    });
  }

  /* ---------- 4 · Formulário → mensagem pronta no WhatsApp ---------- */
  function initBookingForm() {
    var form = $('#bookForm');
    if (!form) return;
    var nameInput = $('#fNome');
    var nameField = $('#fieldNome');
    var hint = $('#formHint');

    function radioValue(name) {
      var checked = form.querySelector('input[name="' + name + '"]:checked');
      return checked ? checked.value : '';
    }

    function buildMessage() {
      var name = nameInput.value.trim();
      var day = radioValue('fDia');
      var shift = radioValue('fTurno');
      var visit = radioValue('fVez');
      var note = $('#fObs').value.trim();
      var lines = ['Olá! ' + (name ? 'Sou ' + name + '. ' : '') + 'Quero agendar: ' + $('#fProc').value + '.'];
      if (day || shift) lines.push('Prefiro ' + (day || 'qualquer dia') + (shift ? ', ' + shift : '') + '.');
      if (visit) lines.push(visit);
      if (note) lines.push(note);
      lines.push('Podem me confirmar os horários disponíveis?');
      return lines.join('\n');
    }

    function updatePreview() {
      var bubble = $('#pvBubble');
      if (bubble) bubble.textContent = buildMessage();
    }

    function validateName(showError) {
      var ok = nameInput.value.trim().length >= 2;
      nameField.classList.toggle('invalid', !ok && showError);
      nameInput.setAttribute('aria-invalid', !ok && showError ? 'true' : 'false');
      return ok;
    }

    form.addEventListener('input', function () {
      updatePreview();
      if (nameField.classList.contains('invalid')) validateName(true);
    });
    form.addEventListener('change', updatePreview);
    nameInput.addEventListener('blur', function () {
      if (nameInput.value.trim()) validateName(true);
    });
    updatePreview();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateName(true)) {
        if (hint) hint.textContent = 'Falta só seu nome para montar a mensagem.';
        nameInput.focus();
        return;
      }
      var url = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(buildMessage());
      var button = $('#fBtn');
      var originalLabel = button.innerHTML;
      button.innerHTML = 'Abrindo o WhatsApp…';
      button.disabled = true;

      var opened = window.open(url, '_blank', 'noopener');
      var fallback = $('#fFallback');
      if (opened) {
        if (hint) hint.textContent = 'WhatsApp aberto com a mensagem pronta — é só tocar em enviar por lá. A equipe confirma a disponibilidade.';
        if (fallback) fallback.classList.remove('show');
      } else { // navegador bloqueou a abertura automática: oferece o link
        if (hint) hint.textContent = 'O navegador bloqueou a abertura automática. Use o link abaixo:';
        $('#fFallbackLink').href = url;
        if (fallback) fallback.classList.add('show');
      }
      setTimeout(function () {
        button.innerHTML = originalLabel;
        button.disabled = false;
      }, 2200);
    });
  }

  /* ---------- 5 · Vídeos: baixam e tocam só perto da tela ----------
     No HTML o <source> usa data-src e preload="none": nada baixa no
     carregamento da página (nem a cópia oculta mobile/desktop), o
     poster segura o visual. Ao chegar a ~300px da tela o arquivo é
     ligado; toca mudo em loop só enquanto visível e pausa fora dela.
     Premiação: 4K (data-hires) só em tela grande + conexão rápida,
     decidido na hora de baixar; no mobile fica a versão leve.
     Movimento reduzido ou economia de dados: fica o poster. */
  function ensureLoaded(video) {
    if (video.dataset.loaded) return;
    var source = video.querySelector('source[data-src]');
    if (!source) return;
    var conn = navigator.connection || {};
    if (conn.saveData) return;
    var hires = video.getAttribute('data-hires');
    var fast = !conn.effectiveType || conn.effectiveType === '4g';
    source.src = (hires && fast && window.matchMedia('(min-width: 1024px)').matches)
      ? hires : source.getAttribute('data-src');
    video.dataset.loaded = '1';
    video.load();
  }

  function playSafe(video) {
    ensureLoaded(video);
    if (!video.dataset.loaded) return;
    var promise = video.play();
    if (promise) promise.catch(function () {});
  }

  function initVideos() {
    if (reducedMotion || !('IntersectionObserver' in window)) return;
    var videos = $$('video[data-loop]');
    // Pré-carrega um pouco antes de entrar, para não piscar o poster
    var loadObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          ensureLoaded(entry.target);
          loadObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '300px 0px' });
    var playObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;
        var inProcPhoto = video.closest('.proc-photo');
        if (entry.isIntersecting && (!inProcPhoto || video.classList.contains('on'))) playSafe(video);
        else video.pause();
      });
    }, { threshold: 0.2 });
    videos.forEach(function (video) {
      loadObserver.observe(video);
      playObserver.observe(video);
    });
  }

  /* ---------- 6 · Reveal no scroll ----------
     Elementos .rv e .divide ganham .in ao entrar na tela (uma vez).
     Com movimento reduzido, tudo já nasce visível. */
  function initReveal() {
    var targets = $$('.rv, .divide');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    // Conteúdo nasce visível: o estado inicial do reveal só existe
    // depois desta classe, posta pelo próprio JS que vai observar.
    // Se o script/observer falhar, nada fica escondido.
    document.documentElement.classList.add('reveal-armed');
    var pending = targets.slice();
    function reveal(el) {
      el.classList.add('in');
      observer.unobserve(el);
      var i = pending.indexOf(el);
      if (i > -1) pending.splice(i, 1);
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) reveal(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px 8% 0px' });
    targets.forEach(function (el) { observer.observe(el); });
    // Rede de segurança: se o observer não disparar (salto por âncora,
    // captura de página inteira), revela o que já passou pela tela.
    function sweep() {
      var limit = window.innerHeight * 1.08;
      pending.slice().forEach(function (el) {
        if (el.getBoundingClientRect().top < limit) reveal(el);
      });
    }
    window.addEventListener('scroll', sweep, { passive: true });
    window.addEventListener('resize', sweep);
    setTimeout(sweep, 1200);
  }

  /* ---------- 7 · Parallax sutil ----------
     data-px="0.04" desloca na vertical; data-px-x na horizontal
     (palavras-fantasma das divisões). data-px-scale mantém um zoom
     leve para a foto não mostrar as bordas ao deslocar. */
  var parallaxItems = [];
  var parallaxFrame = 0;

  function initParallax() {
    if (reducedMotion) return;
    document.body.classList.add('px');
    parallaxItems = $$('[data-px], [data-px-x]').map(function (el) {
      return { el: el, current: 0, target: 0 };
    });
    requestParallax();
  }

  function computeParallaxTargets() {
    var vh = window.innerHeight;
    var mobile = window.innerWidth <= 640;
    parallaxItems.forEach(function (item) {
      var rect = item.el.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) { item.target = item.current; return; }
      var p = (rect.top + rect.height / 2 - vh / 2) / vh; // -0,5..0,5 na tela
      if (item.el.hasAttribute('data-px-x')) {
        var capX = mobile ? 14 : 58;
        item.target = clamp(-p * parseFloat(item.el.getAttribute('data-px-x')) * vh, capX);
      } else {
        var cap = Math.min(mobile ? 13 : 24, Math.max(8, rect.height * 0.035));
        item.target = clamp(-p * parseFloat(item.el.getAttribute('data-px')) * vh * (mobile ? 0.6 : 1), cap);
      }
    });
  }

  function clamp(value, cap) { return Math.max(-cap, Math.min(cap, value)); }

  function parallaxStep() {
    parallaxFrame = 0;
    var moving = false;
    parallaxItems.forEach(function (item) {
      var diff = item.target - item.current;
      if (Math.abs(diff) > 0.05) { item.current += diff * 0.11; moving = true; }
      else item.current = item.target;
      if (item.el.hasAttribute('data-px-x')) {
        item.el.style.transform = 'translate(-50%, 0) translateX(' + item.current.toFixed(1) + 'px)';
      } else {
        item.el.style.transform = 'translateY(' + item.current.toFixed(1) + 'px)' +
          (item.el.hasAttribute('data-px-scale') ? ' scale(1.09)' : '');
      }
    });
    if (moving) parallaxFrame = requestAnimationFrame(parallaxStep);
  }

  function requestParallax() {
    if (!parallaxItems.length) return;
    computeParallaxTargets();
    if (!parallaxFrame) parallaxFrame = requestAnimationFrame(parallaxStep);
  }

  /* ---------- 8 · Barra mobile: sem duplicar o agendar ----------
     A barra fixa (Agendar/WhatsApp) fica oculta enquanto os botões do
     hero estão na tela — no início, só eles aparecem. Quando os botões
     do hero saem por cima (rolagem), a barra sobe suave; ao voltar ao
     topo, some de novo. Oculta, sai também do teclado/leitor de tela
     (inert + aria-hidden). Sem IntersectionObserver, fica visível. */
  function initMobileBar() {
    var bar = $('.mobile-bar');
    var heroCta = $('.hero-cta');
    if (!bar || !heroCta) return;

    function setVisible(visible) {
      bar.classList.toggle('show', visible);
      bar.inert = !visible;
      bar.setAttribute('aria-hidden', visible ? 'false' : 'true');
    }

    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    setVisible(false);

    // rootMargin de -64px no topo: os botões contam como "saídos" quando
    // passam sob o cabeçalho fixo. Só mostra se saíram por cima
    // (bottom <= 64); se ainda estão abaixo da dobra, segue oculta.
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 64);
      });
    }, { threshold: 0, rootMargin: '-64px 0px 0px 0px' });
    observer.observe(heroCta);
  }

  /* ---------- 9 · Menu completo: item ativo ao rolar ----------
     Marca .active + aria-current no item (desktop e mobile) da seção
     que está no meio da tela. Início observa o hero; Agendar, #agendar. */
  function initScrollSpy() {
    var links = $$('nav.desk a[href^="#"], .mmenu a.big[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    function setActive(id) {
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }

    var seen = {};
    var targets = [];
    links.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      if (seen[id]) return;
      seen[id] = true;
      var el = id === 'inicio' ? $('.hero') : document.getElementById(id);
      if (el) { el.setAttribute('data-spy', id); targets.push(el); }
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.getAttribute('data-spy'));
      });
    }, { rootMargin: '-38% 0px -55% 0px' });
    targets.forEach(function (el) { observer.observe(el); });
    setActive('inicio');
  }

  /* ---------- Liga tudo ---------- */
  initMenu();
  initScrollSpy();
  initMobileBar();
  initProcedures();
  initBookingForm();
  initVideos();
  initReveal();
  window.__maiaraReady = true; // desarma o watchdog do index.html
  initParallax();
  updateChrome();

  window.addEventListener('scroll', function () {
    updateChrome();
    requestParallax();
  }, { passive: true });
  window.addEventListener('resize', function () {
    updateChrome();
    requestParallax();
  });
})();
