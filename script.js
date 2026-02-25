/* ============================================================
   ZIAD REDA PORTFOLIO — script.js
   ============================================================ */

/* ---------- STATE ---------- */
let isSoloMode = false;   // true when a section was opened via navbar click

/* ============================================================
   TYPEWRITER EFFECT
   ============================================================ */
const roles = [
  'Math & CS Student',
  'Penetration Tester',
  'AI & Prompt Engineering',
];
let roleIndex = 0;
let charIndex  = 0;
let deleting   = false;
const typeEl   = document.getElementById('typewriter');

function type() {
  const current = roles[roleIndex];
  if (!deleting) {
    typeEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typeEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting   = false;
      roleIndex  = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(type, deleting ? 60 : 100);
}
setTimeout(type, 900);

/* ============================================================
   NAVBAR — scroll class & active link on scroll
   ============================================================ */
const navbar    = document.getElementById('navbar');
const sections  = document.querySelectorAll('.section');
const navLinks  = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navList   = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  // Scrolled class
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  // In normal (non-solo) mode update active link as user scrolls
  if (!isSoloMode) {
    let current = '';
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top <= window.innerHeight / 2) {
        current = sec.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }
});

/* ============================================================
   HAMBURGER MENU
   ============================================================ */
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navList.classList.toggle('open');
});

/* ============================================================
   SCROLL-TRIGGERED REVEAL
   ============================================================ */
const revealEls = document.querySelectorAll('.reveal-up');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach(el => observer.observe(el));

/* ============================================================
   NAVBAR CLICK — Solo Section Mode
   ============================================================ */
navLinks.forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    // Close mobile menu
    hamburger.classList.remove('open');
    navList.classList.remove('open');

    const targetId = this.dataset.section;

    // Mark active
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');

    // Enter solo mode
    enterSoloMode(targetId);
  });
});

function enterSoloMode(targetId) {
  isSoloMode = true;

  // Hide all sections except target
  sections.forEach(sec => {
    if (sec.id === targetId) {
      sec.classList.remove('hidden-section');
      // Re-trigger reveal animations inside that section
      const reveals = sec.querySelectorAll('.reveal-up');
      reveals.forEach(el => {
        el.classList.remove('visible');
        void el.offsetWidth; // reflow
        setTimeout(() => el.classList.add('visible'), 50);
      });
    } else {
      sec.classList.add('hidden-section');
    }
  });

  // Scroll to top of that section smoothly
  const targetSec = document.getElementById(targetId);
  setTimeout(() => {
    targetSec.scrollIntoView({ behavior: 'smooth' });
  }, 50);

  // Also show footer only when contact is selected
  const footer = document.querySelector('.footer');
  footer.style.display = (targetId === 'contact') ? '' : 'none';
}

/* ============================================================
   EXIT SOLO MODE on manual scroll
   ============================================================ */
let scrollTimer = null;

window.addEventListener('wheel', exitSoloOnScroll, { passive: true });
window.addEventListener('touchmove', exitSoloOnScroll, { passive: true });

function exitSoloOnScroll() {
  if (!isSoloMode) return;
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(exitSoloMode, 10);
}

function exitSoloMode() {
  if (!isSoloMode) return;
  isSoloMode = false;

  // Show all sections
  sections.forEach(sec => sec.classList.remove('hidden-section'));
  const footer = document.querySelector('.footer');
  footer.style.display = '';
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('formStatus');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formStatus.style.color = '#f87171';
    formStatus.textContent = 'Please fill in all fields.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formStatus.style.color = '#f87171';
    formStatus.textContent = 'Please enter a valid email address.';
    return;
  }

  // Simulate send (open mailto)
  const mailtoLink =
    `mailto:bebo79747@gmail.com?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0AFrom: ${encodeURIComponent(email)}`;
  window.location.href = mailtoLink;

  formStatus.style.color = '#38bdf8';
  formStatus.textContent = '✓ Message sent successfully!';

  contactForm.reset();
  setTimeout(() => (formStatus.textContent = ''), 4000);
});
