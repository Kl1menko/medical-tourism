// ── NAV SCROLL EFFECT ──
const nav = document.getElementById('nav');

function updateNav() {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// ── MOBILE MENU ──
function openMenu() {
  document.getElementById('mobileMenu').classList.add('open');
}
function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
  .forEach(el => revealObserver.observe(el));

// ── PROGRESS BAR ANIMATION ──
const progressFill = document.getElementById('progressFill');
if (progressFill) {
  const progressObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => { progressFill.style.width = '78%'; }, 300);
        progressObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  progressObserver.observe(progressFill.closest('.hero-card'));
}

// ── CLINIC LIST ANIMATION ──
function runClinicAnimation() {
  const clinics = [
    { id: 0, status: 'verified', delay: 600 },
    { id: 1, status: 'verified', delay: 1400 },
    { id: 2, status: 'pending',  delay: 2200 },
  ];

  clinics.forEach(c => {
    const el = document.getElementById('clinic-' + c.id);
    if (!el) return;
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateX(0)';
    }, c.delay - 400);
  });

  clinics.forEach(c => {
    setTimeout(() => {
      const dot   = document.getElementById('dot-' + c.id);
      const badge = document.getElementById('badge-' + c.id);
      if (!dot || !badge) return;

      if (c.status === 'verified') {
        dot.style.background = '#22c55e';
        dot.style.boxShadow  = '0 0 0 3px rgba(34,197,94,0.3)';
        setTimeout(() => { dot.style.boxShadow = 'none'; }, 700);

        badge.className = 'clinic-badge badge-verified';
        badge.innerHTML = '<svg style="display:inline;vertical-align:middle;margin-right:4px" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>Verified';
        badge.style.opacity = '1';
      } else {
        dot.style.background = '#feb204';
        dot.style.boxShadow  = '0 0 0 3px rgba(254,178,4,0.35)';

        badge.className = 'clinic-badge badge-pending';
        badge.innerHTML = 'Review';
        badge.style.opacity = '1';

        let on = true;
        setInterval(() => {
          on = !on;
          dot.style.boxShadow = on
            ? '0 0 0 4px rgba(254,178,4,0.35)'
            : '0 0 0 0px rgba(254,178,4,0)';
        }, 900);
      }
    }, c.delay);
  });
}

const clinicList = document.getElementById('clinicList');
if (clinicList) {
  const clinicObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        runClinicAnimation();
        clinicObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  clinicObserver.observe(clinicList);
}

// ── CONTACT FORM SUBMIT ──
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  btn.textContent = '✓ Enquiry Sent!';
  btn.style.background = '#059669';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Enquiry';
    btn.style.background = '';
    btn.disabled = false;
  }, 3000);
}
