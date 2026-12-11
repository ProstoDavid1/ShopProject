const burger = document.querySelector('.burger');
const menu = document.querySelector('.nav-buttons');

burger.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open'); // добавить или убрать класс
  burger.classList.toggle('open', isOpen);      // крестик
  burger.setAttribute('aria-expanded', isOpen);
});
