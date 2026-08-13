// ============================================
// Footer year
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// Nav scroll state + mobile toggle
// ============================================
const navWrap = document.querySelector('.nav-wrap');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  navWrap.classList.toggle('scrolled', window.scrollY > 10);
});

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ============================================
// Custom cursor dot
// ============================================
const cursorDot = document.querySelector('.cursor-dot');
if (cursorDot && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('mousemove', (e) => {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
  });
}

// ============================================
// Scroll reveal animations
// ============================================
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => revealObserver.observe(el));

// ============================================
// Animated stat counters
// ============================================
const statNums = document.querySelectorAll('.stat-num[data-count]');

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      let current = 0;
      const duration = 900;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        current = Math.floor(progress * target);
        el.textContent = current;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target;
        }
      }
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => countObserver.observe(el));

// ============================================
// Terminal typing animation
// ============================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const typeLines = [
  { el: document.getElementById('typeLine1'), text: 'whoami', speed: 70 },
  { el: document.getElementById('typeLine2'), text: '> Aswin Sreenivas — Computer Engineering Graduate', speed: 18 },
  { el: document.getElementById('typeLine3'), text: '> status: learning through projects...', speed: 18 },
];

function typeSequence(index) {
  if (index >= typeLines.length) return;
  const { el, text, speed } = typeLines[index];
  if (!el) return;

  if (prefersReducedMotion) {
    el.textContent = text;
    typeSequence(index + 1);
    return;
  }

  let i = 0;
  function typeChar() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(typeChar, speed);
    } else {
      setTimeout(() => typeSequence(index + 1), 300);
    }
  }
  typeChar();
}

// Start typing after hero entrance animations begin
setTimeout(() => typeSequence(0), 400);