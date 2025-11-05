// Typing Effect
new Typed('#typed', {
  strings: ['NLP Developer', 'Empathy Engineer', 'AI with Soul'],
  typeSpeed: 70,
  backSpeed: 50,
  backDelay: 1800,
  loop: true,
  showCursor: true,
  cursorChar: '_'
});

// Nav Active + Scroll
window.addEventListener('scroll', () => {
  let current = '';
  document.querySelectorAll('section').forEach(sec => {
    if (scrollY >= sec.offsetTop - 150) current = sec.id;
  });
  document.querySelectorAll('#nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
  document.getElementById('navbar').classList.toggle('scrolled', scrollY > 50);
});

// Scroll Animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting && e.target.classList.add('show'));
}, { threshold: 0.15 });
document.querySelectorAll('.section').forEach(s => observer.observe(s));

// Mobile Menu
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('show');
});

// Dark Toggle
const toggle = document.getElementById('dark-toggle');
const icon = document.getElementById('toggle-icon');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  icon.textContent = document.body.classList.contains('light') ? 'Light Mode' : 'Dark Mode';
});

// CONTACT FORM POPUP
const openBtn = document.getElementById('open-form');
const popup = document.getElementById('contact-form-popup');
const closeBtn = document.getElementById('close-form');

openBtn.addEventListener('click', (e) => {
  e.preventDefault();
  popup.classList.add('show');
});

closeBtn.addEventListener('click', () => {
  popup.classList.remove('show');
});

// Close on outside click
popup.addEventListener('click', (e) => {
  if (e.target === popup) {
    popup.classList.remove('show');
  }
});

