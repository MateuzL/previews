/* Clínica Flávia Marinho — interações mínimas.
   Reveal suave ao rolar + barra mobile após o hero.
   Conteúdo nasce visível: sem JS ou com reduced-motion, nada fica escondido. */
(function () {
  'use strict';

  var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1 · Reveal: observa uma vez, revela e para de observar (sem tremedeira) */
  var alvos = document.querySelectorAll('.reveal, .reveal-img, .secao-cab');
  if (!reduzMovimento && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visivel');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    alvos.forEach(function (el) { io.observe(el); });

    /* Rede de segurança: se algo não disparar, revela tudo em 2,5s */
    setTimeout(function () {
      alvos.forEach(function (el) { el.classList.add('visivel'); });
    }, 2500);
  } else {
    alvos.forEach(function (el) { el.classList.add('visivel'); });
  }

  /* 2 · Barra inferior mobile: aparece só depois que o hero sai da tela */
  var barra = document.getElementById('barraMobile');
  var hero = document.getElementById('inicio');
  if (barra && hero && 'IntersectionObserver' in window) {
    var link = barra.querySelector('a');
    new IntersectionObserver(function (entradas) {
      var heroVisivel = entradas[0].isIntersecting;
      barra.classList.toggle('mostrar', !heroVisivel);
      barra.setAttribute('aria-hidden', heroVisivel ? 'true' : 'false');
      if (link) link.tabIndex = heroVisivel ? -1 : 0;
    }, { threshold: 0.05 }).observe(hero);
  }
})();
