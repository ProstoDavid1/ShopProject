const burger = document.querySelector('.burger');
const menu = document.querySelector('.nav-buttons');

burger.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open'); // добавить или убрать класс
  burger.classList.toggle('open', isOpen);      // крестик
  burger.setAttribute('aria-expanded', isOpen);
});
const SPEED = 120; // пикселей в секунду: больше значение, быстрее строка

document.querySelectorAll('.scrolling-text-container').forEach(container => {
  const track = container.querySelector('.scrolling-text-track');
  const original = track.querySelector('.scrolling-text-group');

  function setup() {
    track.querySelectorAll('[data-clone]').forEach(el => el.remove());

    const groupWidth = original.getBoundingClientRect().width;
    if (!groupWidth) return;

    // сколько групп нужно, чтобы половина трека перекрывала контейнер
    const perHalf = Math.ceil(container.offsetWidth / groupWidth);
    const total = perHalf * 2;

    for (let i = 1; i < total; i++) {
      const clone = original.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.dataset.clone = '';
      track.appendChild(clone);
    }

    track.style.animationDuration = `${(perHalf * groupWidth) / SPEED}s`;
  }

  document.fonts.ready.then(setup);

  let t;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(setup, 150);
  });
});