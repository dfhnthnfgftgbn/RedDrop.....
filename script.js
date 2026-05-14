/* Cursor */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
});
function animateCursor() {
  rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();
document.querySelectorAll('a, button, .faq-item, .bt-card, .step').forEach(el => {
  el.addEventListener('mouseenter', () => { ring.style.width = '56px'; ring.style.height = '56px'; cursor.style.transform = 'translate(-50%,-50%) scale(0.4)'; });
  el.addEventListener('mouseleave', () => { ring.style.width = '36px'; ring.style.height = '36px'; cursor.style.transform = 'translate(-50%,-50%) scale(1)'; });
});

/* Nav scroll */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* Reveal on scroll */
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
reveals.forEach(el => obs.observe(el));

/* Counter animation */
function animateCount(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start).toLocaleString();
    if (start >= target) clearInterval(timer);
  }, 16);
}
const countObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = parseInt(e.target.dataset.target);
      animateCount(e.target, target);
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => countObs.observe(el));
const countUpObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = parseInt(e.target.dataset.target);
      animateCount(e.target, target);
      countUpObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.count-up').forEach((el, i) => {
  const targets = [12400, 3800, 98, 48];
  el.dataset.target = targets[i];
  countUpObs.observe(el);
});

/* Tabs */
function switchTab(tab) {
  document.getElementById('tab-donor').classList.toggle('active', tab === 'donor');
  document.getElementById('tab-receiver').classList.toggle('active', tab === 'receiver');
  document.getElementById('form-donor').style.display = tab === 'donor' ? '' : 'none';
  document.getElementById('form-receiver').style.display = tab === 'receiver' ? '' : 'none';
}

/* FAQ */
function toggleFaq(item) {
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

/* Register handler */
function handleRegister(e) {
  e.preventDefault();
  const toast = document.getElementById('toast');
  document.getElementById('toast-title').textContent = 'Registered successfully!';
  document.getElementById('toast-body').textContent = 'Welcome to REDDROP. Check your email to verify your account.';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

/* Mobile menu */
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
  links.style.flexDirection = 'column';
  links.style.position = 'absolute';
  links.style.top = '72px'; links.style.right = '32px';
  links.style.background = 'var(--ink-2)';
  links.style.padding = '20px'; links.style.gap = '20px';
  links.style.border = '1px solid rgba(200,16,46,0.2)';
  links.style.borderRadius = '2px';
}

/* Blood type chip rotation on hero */
const rotatingType = document.querySelector('.blood-type-badge');
const types = ['O−', 'A+', 'B+', 'AB+', 'O+', 'A−', 'B−', 'AB−'];
let ti = 0;
setInterval(() => {
  ti = (ti + 1) % types.length;
  rotatingType.style.opacity = '0';
  setTimeout(() => { rotatingType.textContent = types[ti]; rotatingType.style.opacity = '0.9'; }, 300);
}, 2000);
rotatingType.style.transition = 'opacity 0.3s';
