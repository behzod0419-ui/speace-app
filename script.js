/* ====================================================
   COSMORA — SCRIPT.JS
   ==================================================== */

// ---- Custom cursor ----
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .tech-card, .gallery-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
    cursorFollower.style.transform = 'translate(-50%,-50%) scale(1.5)';
    cursorFollower.style.borderColor = 'rgba(168,85,247,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursorFollower.style.transform = 'translate(-50%,-50%) scale(1)';
    cursorFollower.style.borderColor = 'rgba(168,85,247,0.5)';
  });
});

// ---- Starfield ----
(function buildStars() {
  const field = document.getElementById('starField');
  if (!field) return;
  const count = 200;
  const frag  = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2.5 + 0.5;
    s.style.cssText = `
      width:${size}px;
      height:${size}px;
      top:${Math.random() * 100}%;
      left:${Math.random() * 100}%;
      --dur:${2 + Math.random() * 4}s;
      --delay:${Math.random() * 5}s;
      --min-op:${0.1 + Math.random() * 0.3};
    `;
    frag.appendChild(s);
  }
  field.appendChild(frag);
})();

// ---- Parallax hero on scroll ----
const heroBg = document.getElementById('heroBg');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (heroBg) {
    heroBg.style.transform = `scale(1.1) translateY(${scrollY * 0.25}px)`;
  }
});

// ---- Navbar scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- Hamburger ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

// ---- Smooth active nav highlight ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function setActiveNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 200) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--purple-lt)';
    }
  });
}
window.addEventListener('scroll', setActiveNav);

// ---- Intersection Observer — reveal on scroll ----
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObs.observe(el));

// Trigger hero reveals immediately
document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
  setTimeout(() => el.classList.add('revealed'), 100 + i * 180);
});

// ---- Animated stat counters ----
const statNumbers = document.querySelectorAll('.stat-number');

const counterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      animateCounter(el, target);
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObs.observe(el));

function animateCounter(el, target) {
  const duration = 1800;
  const start = performance.now();
  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); // cubic ease-out
    el.textContent = Math.round(ease * target);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

// ---- Card 3D tilt ----
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const cx    = rect.left + rect.width  / 2;
    const cy    = rect.top  + rect.height / 2;
    const rotX  = ((e.clientY - cy) / (rect.height / 2)) * -7;
    const rotY  = ((e.clientX - cx) / (rect.width  / 2)) *  7;
    card.style.transform = `translateY(-8px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    card.style.transition = 'box-shadow 0.1s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'var(--transition)';
  });
});

// ---- Video modal ----
const playBtn     = document.getElementById('playBtn');
const videoModal  = document.getElementById('videoModal');
const modalClose  = document.getElementById('modalClose');
const modalBdrop  = document.getElementById('modalBackdrop');

function openModal()  { videoModal.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeModal() { videoModal.classList.remove('open'); document.body.style.overflow = ''; }

playBtn.addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);
modalBdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ---- Form submission ----
function handleForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-primary');
  const success = document.getElementById('formSuccess');

  // Visual feedback
  btn.style.opacity = '0.6';
  btn.style.pointerEvents = 'none';
  btn.querySelector('span').textContent = 'Transmitting…';

  setTimeout(() => {
    e.target.reset();
    btn.style.opacity = '';
    btn.style.pointerEvents = '';
    btn.querySelector('span').textContent = 'Send Transmission';
    success.classList.add('visible');
    setTimeout(() => success.classList.remove('visible'), 4000);
  }, 1600);
}

// Expose to global for inline handler
window.handleForm = handleForm;

// ---- Gallery image lazy parallax ----
const galleryItems = document.querySelectorAll('.gallery-item img');
const galleryObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
    }
  });
}, { threshold: 0.1 });
galleryItems.forEach(img => {
  img.style.transition = 'opacity 0.6s, transform 0.7s cubic-bezier(0.22,1,0.36,1)';
  galleryObs.observe(img);
});

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- Floating orbit rings parallax ----
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  document.querySelectorAll('.orbit-ring').forEach((ring, i) => {
    const speed = (i + 1) * 0.04;
    ring.style.transform = ring.style.transform.replace(
      /translateY\([^)]*\)/,
      ''
    );
    ring.style.marginTop = `${y * speed}px`;
  });
});