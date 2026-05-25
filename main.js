import './style.css';

// =====================
// Sticky Header Shadow on Scroll
// =====================
const header = document.getElementById('main-header');

window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 80
    ? '0 4px 30px rgba(0,0,0,0.15)'
    : '0 2px 20px rgba(0,0,0,0.1)';
});

// =====================
// Active Nav Link on Scroll
// =====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

// =====================
// Hamburger + Mobile Nav
// =====================
const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('main-nav');
const overlay = document.getElementById('nav-overlay');

function openNav() {
  mainNav.classList.add('open');
  overlay.classList.add('open');
  hamburger.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeNav() {
  mainNav.classList.remove('open');
  overlay.classList.remove('open');
  hamburger.classList.remove('active');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  mainNav.classList.contains('open') ? closeNav() : openNav();
});
overlay.addEventListener('click', closeNav);
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) closeNav();
});

// =====================
// Smooth Scroll on Nav Click
// =====================
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const id = link.getAttribute('href').substring(1);
    const target = document.getElementById(id);
    if (target) {
      window.scrollTo({ top: target.offsetTop - 65, behavior: 'smooth' });
    }
    closeNav();
  });
});

// =====================
// Menu Tabs
// =====================
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.getAttribute('data-tab');
    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${tabId}`).classList.add('active');
  });
});

// =====================
// Scroll Reveal Animations
// =====================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// =====================
// Contact Form Submit
// =====================
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Message Sent! ✓';
    btn.style.background = '#2e7d32';
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}
