// Mobile menu, the Services dropdown on touch screens, and the footer year.
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.drop > button').forEach(function (button) {
    button.addEventListener('click', function () {
      var drop = button.parentElement;
      var open = drop.classList.toggle('open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function (event) {
    document.querySelectorAll('.drop.open').forEach(function (drop) {
      if (!drop.contains(event.target)) {
        drop.classList.remove('open');
        drop.querySelector('button').setAttribute('aria-expanded', 'false');
      }
    });
  });
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
