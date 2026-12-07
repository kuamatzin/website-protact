const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  menu.classList.toggle('is-open', !open);
});
menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  toggle?.setAttribute('aria-expanded', 'false');
  menu.classList.remove('is-open');
}));
document.querySelectorAll('[data-service]').forEach((link) => link.addEventListener('click', () => {
  const field = document.querySelector('select[name="interes"]');
  if (field) field.value = link.dataset.service;
}));
document.querySelectorAll('.identity-reveal').forEach((reveal) => reveal.addEventListener('toggle', () => {
  if (!reveal.open) return;
  document.querySelectorAll('.identity-reveal[open]').forEach((other) => {
    if (other !== reveal) other.open = false;
  });
}));
