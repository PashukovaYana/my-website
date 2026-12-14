import './style.css';
const cards = document.querySelectorAll('.project-card');
cards.forEach((card) => card.addEventListener('click', () => card.classList.toggle('is-selected')));
const links = document.querySelectorAll('.site-header nav a');
links.forEach((link) => link.addEventListener('click', () => {
  links.forEach((item) => item.removeAttribute('aria-current'));
  link.setAttribute('aria-current', 'location');
}));
