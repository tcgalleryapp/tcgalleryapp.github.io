(() => {
  'use strict';

  // Año del pie
  document.getElementById('year').textContent = new Date().getFullYear();

  // Cartas de ejemplo para la carpeta del móvil
  // tonos dorados, champán, bronce y negro
  const palettes = [
    ['#f7e3a1', '#b8902a'], ['#3a3426', '#0f0d09'], ['#e9cf7a', '#8a6a17'],
    ['#d9c7a0', '#6d5a35'], ['#c9a24a', '#5e4710'], ['#2a2620', '#0a0907'],
    ['#fbeec4', '#c7a243'], ['#b88a3e', '#4f3510'], ['#e2d3b0', '#7d6a45'],
  ];

  const pageLayouts = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8],
    [2, 5, 0, 7, 1, -1, 4, 8, 3],
    [6, 3, -1, 2, 8, 0, 5, -1, 1],
    [1, 7, 4, -1, 0, 6, 3, 2, -1],
  ];

  function fillPage(el, layout) {
    el.innerHTML = '';
    layout.forEach((p) => {
      const pocket = document.createElement('div');
      pocket.className = 'pocket';
      if (p >= 0) {
        const card = document.createElement('div');
        card.className = 'mini-card';
        card.style.setProperty('--c1', palettes[p][0]);
        card.style.setProperty('--c2', palettes[p][1]);
        pocket.appendChild(card);
      }
      el.appendChild(pocket);
    });
  }

  const turning = document.querySelector('.page.turning');
  const under = document.querySelector('.page.under');
  const pageNum = document.getElementById('page-num');
  let page = 0;

  if (turning && under) {
    fillPage(turning, pageLayouts[0]);
    fillPage(under, pageLayouts[1]);

    // Cada vez que termina el giro, la hoja de debajo pasa a ser la actual
    turning.addEventListener('animationiteration', () => {
      page = (page + 1) % pageLayouts.length;
      fillPage(turning, pageLayouts[page]);
      fillPage(under, pageLayouts[(page + 1) % pageLayouts.length]);
      pageNum.textContent = String(page + 1);
    });
  }

  // Aparición suave de las secciones
  const items = document.querySelectorAll('.feature, .cta');
  items.forEach((el) => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('visible'));
  }
})();
