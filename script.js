const button = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-nav');

button.addEventListener('click', function () {
  menu.classList.toggle('is-open');
});

menu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    menu.classList.remove('is-open');
  });
});


