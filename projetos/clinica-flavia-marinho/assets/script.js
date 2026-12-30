/* Clínica Flávia Marinho — menu, reveal suave e barra mobile.
   Conteúdo nasce visível: sem JS ou com reduced-motion, nada fica escondido. */
(function () {
  'use strict';

  var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1 · Menu mobile: abre/fecha, fecha ao tocar num item, Esc fecha
         e devolve o foco ao botão; clicar fora também fecha. */
  var btn = document.getElementById('menuBtn');
  var painel = document.getElementById('menuPainel');

  function fecharMenu(devolverFoco) {
    if (!btn || !painel) return;
    painel.classList.remove('aberto');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menu');
    if (devolverFoco) btn.focus();
  }

  if (btn && painel) {
    btn.addEventListener('click', function () {
      var aberto = painel.classList.toggle('aberto');
      btn.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      btn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });

    painel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { fecharMenu(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && painel.classList.contains('aberto')) {
        fecharMenu(true);
      }
    });

    document.addEventListener('click', function (e) {
      if (painel.classList.contains('aberto') &&
          !painel.contains(e.target) && !btn.contains(e.target)) {
        fecharMenu(false);
      }
    });

    /* Ao voltar para largura de desktop, o painel não fica "aberto" */
    window.matchMedia('(min-width: 821px)').addEventListener('change', function (e) {
      if (e.matches) fecharMenu(false);
    });
  }

  /* 2 · Item ativo do menu conforme o capítulo em tela */
  var links = painel ? painel.querySelectorAll('a[href^="#"]') : [];
  if ('IntersectionObserver' in window && links.length) {
    var porId = {};
    links.forEach(function (a) { porId[a.getAttribute('href').slice(1)] = a; });
    var ioSecoes = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting && porId[e.target.id]) {
          links.forEach(function (a) { a.classList.remove('ativo'); });
          porId[e.target.id].classList.add('ativo');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) {
      ioSecoes.observe(s);
    });
  }

  /* 3 · Reveal: observa uma vez, revela e para de observar (sem tremedeira) */
  var alvos = document.querySelectorAll('.reveal, .reveal-img, .secao-cab');
  if (!reduzMovimento && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visivel');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    alvos.forEach(function (el) { io.observe(el); });

    /* Rede de segurança: se algo não disparar, revela tudo em 2,5s */
    setTimeout(function () {
      alvos.forEach(function (el) { el.classList.add('visivel'); });
    }, 2500);
  } else {
    alvos.forEach(function (el) { el.classList.add('visivel'); });
  }

  /* 4 · Barra inferior mobile: aparece só depois que o hero sai da tela,
         e some enquanto o menu está aberto (sem sobrepor o painel) */
  var barra = document.getElementById('barraMobile');
  var hero = document.getElementById('inicio');
  if (barra && hero && 'IntersectionObserver' in window) {
    var linkBarra = barra.querySelector('a');
    new IntersectionObserver(function (entradas) {
      var heroVisivel = entradas[0].isIntersecting;
      barra.classList.toggle('mostrar', !heroVisivel);
      barra.setAttribute('aria-hidden', heroVisivel ? 'true' : 'false');
      if (linkBarra) linkBarra.tabIndex = heroVisivel ? -1 : 0;
    }, { threshold: 0.05 }).observe(hero);
  }
})();
