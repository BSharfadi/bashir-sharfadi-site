
// Dark mode toggle
const toggle = document.getElementById('themeToggle');
if (toggle) {
  toggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  });
}
if (localStorage.getItem('theme') === 'dark') {
  document.documentElement.classList.add('dark');
}

// Animated counters
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1500;
  const start = 0;
  const startTime = performance.now();
  function update(now) {
    const p = Math.min((now - startTime) / duration, 1);
    el.textContent = Math.floor(start + p * (target - start)).toLocaleString();
    if (p < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

// Back to top
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 600) backBtn.style.display = 'block';
  else backBtn.style.display = 'none';
});
if (backBtn) backBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// Tabs for Trainings
const tabButtons = document.querySelectorAll('[data-tab]');
const tabPanels = document.querySelectorAll('[data-tab-panel]');
tabButtons.forEach(btn => btn.addEventListener('click', () => {
  const id = btn.dataset.tab;
  tabButtons.forEach(b => b.classList.remove('border-au','text-au'));
  btn.classList.add('border-au','text-au');
  tabPanels.forEach(p => p.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}));

// Init GLightbox
if (typeof GLightbox !== 'undefined') {
  GLightbox({ touchNavigation: true, loop: true });
}

// Charts (Chart.js)
function makeCharts() {
  if (typeof Chart === 'undefined') return;
  // Bar: Journalists Trained per Year
  const ctx1 = document.getElementById('trainedChart');
  if (ctx1) {
    new Chart(ctx1, {
      type: 'bar',
      data: {
        labels: ['2019','2020','2021','2022','2023','2024','2025'],
        datasets: [{
          label: 'Journalists Trained',
          data: [10, 25, 35, 50, 80, 120, 160],
          backgroundColor: 'rgba(225, 29, 72, 0.7)',
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: true }},
        scales: { y: { beginAtZero: true } }
      }
    });
  }
  // Donut: Program Mix
  const ctx2 = document.getElementById('mixChart');
  if (ctx2) {
    new Chart(ctx2, {
      type: 'doughnut',
      data: {
        labels: ['AI in Journalism','Content & Community','NGO/Public Sector'],
        datasets: [{
          data: [55, 30, 15],
          backgroundColor: ['#E11D48','#F59E0B','#0F172A']
        }]
      },
      options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
    });
  }
}
document.addEventListener('DOMContentLoaded', makeCharts);


// Timeline scroll animations
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.remove('opacity-0','translate-x-6');
      e.target.classList.add('opacity-100','translate-x-0');
      timelineObserver.unobserve(e.target);
    }
  });
},{ threshold: 0.2 });

timelineItems.forEach(item => timelineObserver.observe(item));


// Scroll reveal
const srObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      srObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => srObserver.observe(el));


// --- Staggered delays for .reveal within each section ---
document.querySelectorAll('section').forEach(sec => {
  let delay = 0;
  sec.querySelectorAll('.reveal').forEach(el => {
    el.style.setProperty('--reveal-delay', `${delay}ms`);
    delay += 80; // 80ms stagger
  });
});

// --- Charts on scroll (init only once when Impact section enters view) ---
let chartsInited = false;
const impactSection = document.getElementById('impact');
if (impactSection) {
  const impactObserver = new IntersectionObserver((entries)=>{
    entries.forEach(e => {
      if (e.isIntersecting && !chartsInited) {
        chartsInited = true;
        if (typeof makeCharts === 'function') makeCharts();
        impactObserver.disconnect();
      }
    });
  }, {threshold: 0.2});
  impactObserver.observe(impactSection);
}

// --- Scroll Spy for nav ---
const sections = ['about','impact','work','awards','socials','trainings','media','testimonials','contact'];
const navLinks = Array.from(document.querySelectorAll('header nav a'));
function setActive(id) {
  navLinks.forEach(a => a.classList.remove('text-au'));
  const link = navLinks.find(a => a.getAttribute('href') === `#${id}`);
  if (link) link.classList.add('text-au');
}
const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      setActive(e.target.id);
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0.1 });
sections.forEach(id => {
  const el = document.getElementById(id);
  if (el) spyObserver.observe(el);
});

// --- Mobile menu toggle ---
const mobileBtn = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
if (mobileBtn && mobileMenu) {
  mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('show');
  });
}
