// Header background on scroll
window.addEventListener('scroll', function() {
  const header = document.getElementById('header');
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// Typing effect for hero section
const heroText = document.querySelector('.hero-text h2 span');
const text = "James Mendeleev";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    heroText.textContent = text.slice(0, index + 1);
    index++;
    setTimeout(typeEffect, 120);
  }
}
window.addEventListener('load', typeEffect);

// Fade-in animation for About section
window.addEventListener('scroll', function() {
  const aboutSection = document.querySelector('.about-section');
  const sectionPosition = aboutSection.getBoundingClientRect().top;
  const screenPosition = window.innerHeight / 1.2;
  if (sectionPosition < screenPosition) {
    aboutSection.classList.add('fade-in');
  }
});

// Dark mode toggle
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  toggleBtn.textContent =
    document.body.classList.contains('dark-mode') ? 'Light Mode ☀' : 'Dark Mode 🌙';
});

// Optional dark mode styles
const style = document.createElement('style');
style.textContent = `
  body.dark-mode {
    background: #121212;
    color: #eee;
  }
  body.dark-mode header.scrolled {
    background: #222;
  }
  body.dark-mode .section,
  body.dark-mode .about-section {
    background: #1e1e1e;
  }
  body.dark-mode a, 
  body.dark-mode strong {
    color: #00c6ff;
  }
  body.dark-mode .btn {
    background: #00c6ff;
    color: #fff;
  }
`;
document.head.appendChild(style);