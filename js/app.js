/* ============================================================
   AlphaCodex 2.0 — Global Utilities (app.js)
   ============================================================ */

'use strict';

/* ── Toast Notifications ── */
(function initToasts() {
  const container = document.createElement('div');
  container.className = 'toast-container';
  container.id = 'toast-container';
  document.body.appendChild(container);
})();

function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = {
    success: '<i class="fa-solid fa-circle-check toast-icon-success"></i>',
    error:   '<i class="fa-solid fa-circle-xmark toast-icon-error"></i>',
    warning: '<i class="fa-solid fa-triangle-exclamation toast-icon-warning"></i>',
    info:    '<i class="fa-solid fa-circle-info toast-icon-info"></i>',
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    ${icons[type] || icons.info}
    <span>${message}</span>
    <button onclick="this.parentElement.remove()" style="margin-left:auto;color:var(--text-muted);padding:.2rem .4rem;border-radius:4px;">
      <i class="fa-solid fa-xmark"></i>
    </button>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ── Animated Counters ── */
function animateCounter(el, target, duration = 1800) {
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (target - start) * eased);
    el.textContent = formatNumber(current);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = formatNumber(target);
  }
  requestAnimationFrame(update);
}

function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(0) + 'K';
  return n.toString();
}

/* ── Intersection Observer for Counters ── */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  if (!('IntersectionObserver' in window)) {
    counters.forEach(el => {
      el.textContent = formatNumber(parseInt(el.getAttribute('data-counter'), 10) || 0);
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-counter'), 10);
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(c => observer.observe(c));
}

/* ── Fade-in on Scroll ── */
function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-animate]');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('fade-in'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        entry.target.classList.remove('scroll-reveal');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => {
    el.classList.add('scroll-reveal');
    observer.observe(el);
  });

  // Reveal all content as a safeguard if the page is restored from
  // browser history or the observer misses an element.
  window.setTimeout(() => {
    elements.forEach(el => {
      el.classList.add('fade-in');
      el.classList.remove('scroll-reveal');
    });
  }, 2500);
}

/* ── Navbar Mobile Menu ── */
function initNavbar() {
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
    }
  });
}

/* ── Active Nav Link ── */
function setActiveNavLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ── Modal Helpers ── */
function openModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function initModals() {
  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });
}

/* ── Tabs ── */
function initTabs(containerSelector) {
  const containers = document.querySelectorAll(containerSelector || '[data-tabs]');
  containers.forEach(container => {
    const tabs = container.querySelectorAll('.tab-btn');
    const panels = container.querySelectorAll('.tab-panel');

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        if (panels[i]) panels[i].classList.add('active');
      });
    });
  });
}

/* ── LocalStorage Helpers ── */
const Storage = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  },
  remove(key) { localStorage.removeItem(key); },
  append(key, item) {
    const arr = this.get(key) || [];
    arr.push(item);
    return this.set(key, arr);
  }
};

const PRACTICE_STORAGE_KEYS = {
  ATTEMPTED: 'alphacodex_attempted',
  BOOKMARKS: 'alphacodex_bookmarks',
};

function getCurrentUser() {
  return null;
}

function getAttemptedProblems() {
  const value = Storage.get(PRACTICE_STORAGE_KEYS.ATTEMPTED);
  return Array.isArray(value) ? value.filter(Number.isInteger) : [];
}

function markProblemAttempted(problemId) {
  if (!Number.isInteger(problemId) || problemId < 1) return getAttemptedProblems();
  const attempted = getAttemptedProblems();
  if (!attempted.includes(problemId)) {
    attempted.push(problemId);
    Storage.set(PRACTICE_STORAGE_KEYS.ATTEMPTED, attempted);
  }
  return attempted;
}

function getBookmarkedProblems() {
  const value = Storage.get(PRACTICE_STORAGE_KEYS.BOOKMARKS);
  return Array.isArray(value) ? value.filter(Number.isInteger) : [];
}

function toggleBookmark(problemId) {
  if (!Number.isInteger(problemId) || problemId < 1) return getBookmarkedProblems();
  const bookmarks = getBookmarkedProblems();
  const index = bookmarks.indexOf(problemId);
  if (index >= 0) bookmarks.splice(index, 1);
  else bookmarks.push(problemId);
  Storage.set(PRACTICE_STORAGE_KEYS.BOOKMARKS, bookmarks);
  return bookmarks;
}

function isProblemBookmarked(problemId) {
  return getBookmarkedProblems().includes(problemId);
}

/* ── Debounce ── */
function debounce(fn, delay = 300) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/* ── Sanitize HTML (basic) ── */
function sanitize(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ── Format Date ── */
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function timeAgo(dateStr) {
  const d = new Date(dateStr);
  const diff = Date.now() - d.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1)  return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24)  return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

/* ── Random ID ── */
function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

/* ── Get URL Param ── */
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/* ── Difficulty color helper ── */
function getDifficultyClass(diff) {
  const map = { Easy: 'easy', Medium: 'medium', Hard: 'hard' };
  return map[diff] || 'easy';
}

function getDifficultyBadge(diff) {
  return `<span class="badge badge-${getDifficultyClass(diff)}">${diff}</span>`;
}

/* ── Avatar color ── */
const AVATAR_COLORS = [
  ['#6366f1','#818cf8'], ['#22d3ee','#38bdf8'], ['#10b981','#34d399'],
  ['#f59e0b','#fbbf24'], ['#ef4444','#f87171'], ['#8b5cf6','#a78bfa'],
];
function getAvatarStyle(username) {
  const idx = (username || 'U').charCodeAt(0) % AVATAR_COLORS.length;
  const [a, b] = AVATAR_COLORS[idx];
  return `background: linear-gradient(135deg, ${a}, ${b}); color: #fff;`;
}
function getAvatarInitial(name) {
  return (name || 'U')[0].toUpperCase();
}

/* ── Render user avatar ── */
function renderAvatar(user, size = '') {
  const cls = size ? `avatar avatar-${size}` : 'avatar';
  return `<div class="${cls}" style="${getAvatarStyle(user.username)}">${getAvatarInitial(user.name)}</div>`;
}

/* ── Init on DOMContentLoaded ── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  setActiveNavLink();
  initCounters();
  initScrollAnimations();
  initModals();
  initTabs();
  const year = document.getElementById('copyright-year');
  if (year) year.textContent = new Date().getFullYear();
});
