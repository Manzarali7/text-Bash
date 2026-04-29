
// Shared Layout JS

// Global so inline onclick="toggleMenu()" works on every page
window.toggleMenu = function () {
  const nav = document.querySelector('.nav-links');
  if (nav) nav.classList.toggle('active');
};

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle (extra binding in case the inline handler is missing)
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggleBtn && navLinks && !toggleBtn.hasAttribute('onclick')) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Mobile Dropdowns
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
      if (window.innerWidth <= 768 && this.querySelector('.dropdown')) {
        this.classList.toggle('open');
      }
    });
  });

  // Reveal animations on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.classList.add('active'); // Support both 'visible' and 'active' classes
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in, .reveal').forEach(el => observer.observe(el));
});
