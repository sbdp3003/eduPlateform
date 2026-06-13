
let currentPage = 'home';
let isAdmin = false;
let selectedAmount = 1000;

// ── PAGE ROUTING ──
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) {
    el.classList.add('active');
    currentPage = page;
    window.scrollTo({top:0, behavior:'smooth'});
    updateNav(page);
    setTimeout(initAnimations, 100);
    // hide footer for pages that need it
    document.getElementById('main-footer').style.display = page === 'admin' ? 'none' : '';
  }
}

function updateNav(page) {
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });
}

// ── MOBILE MENU ──
function toggleMobile() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

// ── NAV SCROLL ──
window.addEventListener('scroll', () => {
  const nav = document.getElementById('main-nav');
  nav.classList.toggle('scrolled', window.scrollY > 50);
  const st = document.getElementById('scroll-top');
  st.style.display = window.scrollY > 300 ? 'flex' : 'none';
});

// ── ANIMATIONS ──
function initAnimations() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, {threshold: 0.1});
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => obs.observe(el));
}
initAnimations();

// ── AUTH ──
function openAuth(tab) {
  document.getElementById('auth-modal').classList.add('open');
  if (tab) switchAuthTab(tab);
}
function closeAuth() {
  document.getElementById('auth-modal').classList.remove('open');
}
function switchAuthTab(tab, btn) {
  document.getElementById('auth-login').classList.toggle('hidden', tab !== 'login');
  document.getElementById('auth-register').classList.toggle('hidden', tab !== 'register');
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  else document.querySelectorAll('.modal-tab')[tab === 'login' ? 0 : 1].classList.add('active');
}
function doLogin() {
  const email = document.getElementById('login-email').value;
  const pass = document.getElementById('login-pass').value;
  if (email === 'admin@asha.org' && pass === 'admin123') {
    closeAuth();
    showAdminPanel();
  } else {
    showToast('Invalid credentials. Try admin@asha.org / admin123', 'error');
  }
}

// ── ADMIN ──
function showAdminLogin() {
  openAuth('login');
  document.getElementById('login-email').value = 'admin@asha.org';
  document.getElementById('login-pass').value = 'admin123';
}
function showAdminPanel() {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('main-nav').style.display = 'none';
  document.getElementById('main-footer').style.display = 'none';
  document.getElementById('admin-panel').style.display = 'flex';
  showToast('Welcome to Admin Panel!', 'success');
}
function exitAdmin() {
  document.getElementById('admin-panel').style.display = 'none';
  document.getElementById('main-nav').style.display = '';
  document.getElementById('main-footer').style.display = '';
  showPage('home');
  showToast('Logged out of admin panel.', 'success');
}
function switchAdmin(section, link) {
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('admin-' + section);
  if (el) el.classList.add('active');
  document.querySelectorAll('.admin-nav-item').forEach(l => l.classList.remove('active'));
  if (link) link.classList.add('active');
  const titles = {dashboard:'Dashboard', donations:'Donation Management', volunteers:'Volunteer Applications', programs:'Program Management', content:'Edit Content', 'gallery-admin':'Gallery Management', settings:'Settings'};
  document.getElementById('admin-page-title').textContent = titles[section] || 'Admin';
}

// ── DONATION ──
function selectAmount(amt, btn) {
  selectedAmount = amt;
  document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.getElementById('custom-amount').value = '';
}
function customAmount(input) {
  selectedAmount = parseInt(input.value) || 0;
  document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
}
function processDonation() {
  if (selectedAmount < 100) { showToast('Minimum donation is ₹100', 'error'); return; }
  showToast(`Thank you! ₹${selectedAmount.toLocaleString('en-IN')} donation initiated via Razorpay.`, 'success');
}

// ── VOLUNTEER ──
function toggleSkill(chip) { chip.classList.toggle('selected'); }
function submitVolunteer() { showToast('Thank you! Your volunteer application has been submitted.', 'success'); }

// ── CONTACT ──
function submitContact() { showToast('Message sent! We\'ll reply within 24 hours.', 'success'); }

// ── GALLERY ──
function filterGallery(cat, btn) {
  document.querySelectorAll('.g-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.g-item').forEach(item => {
    if (cat === 'all' || item.dataset.cat === cat) { item.style.display = ''; } else { item.style.display = 'none'; }
  });
}

// ── TOAST ──
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  const icon = t.querySelector('i');
  document.getElementById('toast-msg').textContent = msg;
  t.className = 'toast ' + type + ' show';
  icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
  setTimeout(() => t.classList.remove('show'), 3500);
}

// ── CLOSE MODAL ON OUTSIDE CLICK ──
document.getElementById('auth-modal').addEventListener('click', function(e) {
  if (e.target === this) closeAuth();
});

// ── KEYBOARD ESC ──
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAuth(); });

// ── NAV STARTS TRANSPARENT, SCROLLED ADDS BG ──
document.getElementById('main-nav').classList.add('');

