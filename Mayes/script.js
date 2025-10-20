const sections = document.querySelectorAll('main section');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveLink() {
  let current = '';
  const scrollPos = window.scrollY + 220; 
  sections.forEach(section => {
    const top = section.offsetTop;
    if (scrollPos >= top) current = section.id;
  });
  navLinks.forEach(link => {
    const match = link.getAttribute('href').slice(1) === current;
    link.classList.toggle('active', match);
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });
window.addEventListener('load', updateActiveLink);

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (!id.startsWith('#')) return;
    e.preventDefault();
    const el = document.querySelector(id);
    if (!el) return;
    const TOPBAR_H = 64; 
    const y = el.getBoundingClientRect().top + window.scrollY - (window.innerWidth <= 768 ? TOPBAR_H + 8 : 80);
        window.scrollTo({ top: y, behavior: 'smooth' });
  });
});

(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;

  const closeNav = () => {
    nav.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('nav-open', isOpen);
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeNav);
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) closeNav();
  });

  window.addEventListener('scroll', closeNav, { passive: true });
})();
