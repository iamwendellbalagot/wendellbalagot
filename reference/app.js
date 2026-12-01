'use strict';
const routes = ['home', 'projects', 'notes', 'experiments', 'about'];
const pages = [...document.querySelectorAll('[data-page]')];
const navLinks = [...document.querySelectorAll('[data-route]')];
const sidebar = document.querySelector('.sidebar');
const menuButton = document.querySelector('.mobile-menu');
const menuIcon = menuButton.querySelector('use');
const main = document.querySelector('main');
function setMenu(open) {
  sidebar.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuIcon.setAttribute('href', open ? '#i-close' : '#i-menu');
}
function showRoute(moveFocus = false) {
  const hash = location.hash.slice(1).toLowerCase();
  if (hash === 'main') { main.focus(); return; }
  const route = routes.includes(hash) ? hash : 'home';
  pages.forEach(page => { page.hidden = page.dataset.page !== route; });
  navLinks.forEach(link => {
    if (link.dataset.route === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = `Wendell Balagot — ${route[0].toUpperCase()}${route.slice(1)}`;
  document.getElementById('mast-index').textContent = `${route.toUpperCase()} / ${String(routes.indexOf(route) + 1).padStart(2, '0')}`;
  setMenu(false);
  if (moveFocus) { main.focus({preventScroll: true}); window.scrollTo(0, 0); }
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
window.addEventListener('hashchange', () => showRoute(true));
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && sidebar.classList.contains('menu-open')) { setMenu(false); menuButton.focus(); } });
showRoute();
