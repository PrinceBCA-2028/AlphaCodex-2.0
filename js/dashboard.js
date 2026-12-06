/* ============================================================
   AlphaCodex 2.0 — Dashboard Logic (dashboard.js)
   ============================================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  requireAuth();

  const user = getCurrentUser();
  if (!user) return;

  renderUserInfo(user);
  renderStatCards(user);
  renderProgressRing(user);
  renderHeatmap();
  renderLangBreakdown(user);
  renderRecentActivity(user);
  renderRecommended(user);
  renderDailyChallenge();
  initSidebar();
});

/* ── Render User Info ── */
function renderUserInfo(user) {
  const nameEls = document.querySelectorAll('.user-display-name');
  const usernameEls = document.querySelectorAll('.user-display-username');
  const avatarEls = document.querySelectorAll('.user-display-avatar');
  const greetEl = document.getElementById('greeting');

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  nameEls.forEach(el => el.textContent = user.name);
  usernameEls.forEach(el => el.textContent = '@' + user.username);
  avatarEls.forEach(el => {
    el.style.cssText = getAvatarStyle(user.username);
    el.textContent = getAvatarInitial(user.name);
  });
  if (greetEl) greetEl.textContent = greeting + ', ' + user.name.split(' ')[0] + '! 👋';
}

/* ── Stat Cards ── */
function renderStatCards(user) {
  const cards = [
    {
      icon: '🧩', iconBg: 'rgba(99,102,241,.15)', iconColor: '#6366f1',
      value: user.solved || 0, label: 'Problems Solved',
      change: '+3 this week', changeType: 'up'
    },
    {
      icon: '🔥', iconBg: 'rgba(239,68,68,.15)', iconColor: '#ef4444',
      value: user.streak || 0, label: 'Day Streak',
      change: 'Keep it going!', changeType: 'up'
    },
    {
      icon: '⭐', iconBg: 'rgba(245,158,11,.15)', iconColor: '#f59e0b',
      value: user.points || 0, label: 'Total Points',
      change: '+50 today', changeType: 'up'
    },
    {
      icon: '🏆', iconBg: 'rgba(16,185,129,.15)', iconColor: '#10b981',
      value: computeRank(user), label: 'Global Rank',
      change: '↑ 5 positions', changeType: 'up'
    },
  ];

  const container = document.getElementById('stat-cards');
  if (!container) return;
  container.innerHTML = cards.map(c => `
    <div class="stat-card">
      <div class="stat-icon" style="background:${c.iconBg};font-size:1.4rem;">${c.icon}</div>
      <div class="stat-info">
        <div class="stat-value">${formatNumber(c.value)}</div>
        <div class="stat-label">${c.label}</div>
        <div class="stat-change ${c.changeType}">
          <i class="fa-solid ${c.changeType === 'up' ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'}"></i>
          ${c.change}
        </div>
      </div>
    </div>
  `).join('');
}

function computeRank(user) {
  const users = getAllUsers().filter(u => u.role !== 'admin');
  const sorted = users.sort((a, b) => (b.solved || 0) - (a.solved || 0));
  const idx = sorted.findIndex(u => u.id === user.id);
  return idx === -1 ? 999 : idx + 1;
}

/* ── Progress Ring ── */
function renderProgressRing(user) {
  const container = document.getElementById('progress-ring');
  if (!container) return;

  const total = typeof PROBLEMS !== 'undefined' ? PROBLEMS.length : 100;
  const solved = user.solved || 0;
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;

  const r = 54, cx = 64, cy = 64;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  container.innerHTML = `
    <div class="ring-chart">
      <svg width="128" height="128" viewBox="0 0 128 128">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border-color)" stroke-width="10"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
          stroke="url(#ring-grad)" stroke-width="10"
          stroke-dasharray="${circ}" stroke-dashoffset="${offset}"
          stroke-linecap="round"
          style="transition:stroke-dashoffset 1s ease"/>
        <defs>
          <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#6366f1"/>
            <stop offset="100%" stop-color="#22d3ee"/>
          </linearGradient>
        </defs>
      </svg>
      <div class="ring-label">
        <div class="ring-value">${pct}%</div>
        <div class="ring-sub">${solved}/${total}</div>
      </div>
    </div>
    <div style="margin-top:1rem;text-align:center;">
      <div style="font-size:.85rem;color:var(--text-muted);">Problems solved</div>
      <div style="display:flex;justify-content:center;gap:.75rem;margin-top:.75rem;font-size:.8rem;">
        <span style="color:var(--color-success);">Easy: ${Math.floor(solved * 0.5)}</span>
        <span style="color:var(--color-warning);">Med: ${Math.floor(solved * 0.35)}</span>
        <span style="color:var(--color-danger);">Hard: ${Math.floor(solved * 0.15)}</span>
      </div>
    </div>
  `;
}

/* ── Activity Heatmap ── */
function renderHeatmap() {
  const container = document.getElementById('heatmap');
  if (!container) return;

  const submissions = Storage.get('alphacodex_submissions') || [];
  const user = getCurrentUser();
  const userSubs = submissions.filter(s => s.userId === user.id);

  // Count submissions per day (last 70 days = 10 weeks)
  const dayCounts = {};
  const today = new Date();
  for (let i = 69; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    dayCounts[key] = 0;
  }
  userSubs.forEach(s => {
    const key = s.timestamp.split('T')[0];
    if (dayCounts.hasOwnProperty(key)) dayCounts[key]++;
  });

  // Add demo activity for seeded users
  const days = Object.keys(dayCounts);
  days.forEach((d, i) => {
    if (dayCounts[d] === 0 && Math.random() < 0.4) {
      dayCounts[d] = Math.floor(Math.random() * 4) + 1;
    }
  });

  const cells = days.map(d => {
    const count = dayCounts[d];
    let level = 0;
    if (count >= 1) level = 1;
    if (count >= 2) level = 2;
    if (count >= 4) level = 3;
    if (count >= 6) level = 4;
    return `<div class="heatmap-cell level-${level}" title="${d}: ${count} submissions"></div>`;
  }).join('');

  container.innerHTML = `
    <div class="heatmap-grid" style="grid-template-columns:repeat(10,1fr);gap:3px;">${cells}</div>
    <div class="heatmap-labels" style="margin-top:.6rem;">
      <span>Less</span>
      <div class="heatmap-legend">
        <div class="heatmap-cell" style="width:10px;height:10px;background:var(--bg-tertiary);border-radius:2px;"></div>
        <div class="heatmap-cell level-1" style="width:10px;height:10px;border-radius:2px;"></div>
        <div class="heatmap-cell level-2" style="width:10px;height:10px;border-radius:2px;"></div>
        <div class="heatmap-cell level-3" style="width:10px;height:10px;border-radius:2px;"></div>
        <div class="heatmap-cell level-4" style="width:10px;height:10px;border-radius:2px;"></div>
      </div>
      <span>More</span>
    </div>
  `;
}

/* ── Language Breakdown ── */
function renderLangBreakdown(user) {
  const container = document.getElementById('lang-breakdown');
  if (!container) return;

  const langs = [
    { name: 'JavaScript', count: 18, color: '#f7df1e' },
    { name: 'Python',     count: 14, color: '#3572a5' },
    { name: 'Java',       count: 8,  color: '#b07219' },
    { name: 'C++',        count: 5,  color: '#00599c' },
    { name: 'SQL',        count: 2,  color: '#336791' },
  ];

  const total = langs.reduce((s, l) => s + l.count, 0);

  container.innerHTML = langs.map(l => `
    <div class="lang-bar-item">
      <div class="lang-bar-top">
        <span class="lang-bar-name">${l.name}</span>
        <span class="lang-bar-count">${l.count} solved</span>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-bar" style="width:${(l.count/total*100).toFixed(0)}%;background:${l.color};"></div>
      </div>
    </div>
  `).join('');
}

/* ── Recent Activity ── */
function renderRecentActivity(user) {
  const tbody = document.getElementById('activity-tbody');
  if (!tbody || typeof PROBLEMS === 'undefined') return;

  const solved = user.solvedProblems || [];
  const recent = solved.slice(-10).reverse();
  const statuses = ['Accepted', 'Accepted', 'Accepted', 'Time Limit Exceeded', 'Accepted', 'Wrong Answer'];

  tbody.innerHTML = recent.map((id, i) => {
    const p = PROBLEMS.find(pr => pr.id === id);
    if (!p) return '';
    const status = statuses[i % statuses.length];
    const statusColor = status === 'Accepted' ? 'var(--color-success)' : status === 'Wrong Answer' ? 'var(--color-danger)' : 'var(--color-warning)';
    const d = new Date();
    d.setDate(d.getDate() - i);
    return `
      <tr onclick="location.href='problem-detail.html?id=${p.id}'" style="cursor:pointer;">
        <td><span class="font-mono" style="color:var(--text-muted);">#${p.id}</span></td>
        <td style="font-weight:500;">${p.title}</td>
        <td>${getDifficultyBadge(p.difficulty)}</td>
        <td><span class="chip" style="font-size:.72rem;">${(p.language||['JS'])[0]}</span></td>
        <td><span style="color:${statusColor};font-size:.8rem;font-weight:600;">${status}</span></td>
        <td style="color:var(--text-muted);font-size:.8rem;">${timeAgo(d.toISOString())}</td>
      </tr>
    `;
  }).join('') || '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:2rem;">No activity yet. Start solving!</td></tr>';
}

/* ── Recommended Problems ── */
function renderRecommended(user) {
  const container = document.getElementById('recommended');
  if (!container || typeof PROBLEMS === 'undefined') return;

  const solved = new Set(user.solvedProblems || []);
  const level = user.level || 'Beginner';
  const diff = level === 'Beginner' ? 'Easy' : level === 'Advanced' ? 'Hard' : 'Medium';

  const recs = PROBLEMS.filter(p => !solved.has(p.id) && p.difficulty === diff).slice(0, 3);

  container.innerHTML = recs.map((p, i) => `
    <div class="rec-card" onclick="location.href='problem-detail.html?id=${p.id}'">
      <div class="rec-num" style="color:var(--color-primary);">${i + 1}</div>
      <div class="rec-info">
        <div class="rec-title">${p.title}</div>
        <div class="rec-tags">${(p.tags || []).slice(0,3).join(' · ')}</div>
      </div>
      ${getDifficultyBadge(p.difficulty)}
    </div>
  `).join('') || '<p style="color:var(--text-muted);font-size:.875rem;">All caught up!</p>';
}

/* ── Daily Challenge ── */
function renderDailyChallenge() {
  const container = document.getElementById('daily-challenge');
  if (!container || typeof PROBLEMS === 'undefined') return;

  const idx = new Date().getDate() % PROBLEMS.length;
  const p = PROBLEMS[idx];

  container.innerHTML = `
    <div class="daily-label"><i class="fa-solid fa-fire-flame-curved"></i> Daily Challenge</div>
    <h3 style="margin-bottom:.5rem;">${p.title}</h3>
    <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:1rem;">
      ${getDifficultyBadge(p.difficulty)}
      <span style="font-size:.8rem;color:var(--text-muted);">
        <i class="fa-solid fa-users"></i> ${formatNumber(p.submissions)} submissions
      </span>
      <span style="font-size:.8rem;color:var(--text-muted);">
        <i class="fa-solid fa-check-circle"></i> ${p.acceptance}% acceptance
      </span>
    </div>
    <p style="font-size:.875rem;margin-bottom:1.25rem;">${p.description.replace(/<[^>]*>/g,'').slice(0,120)}...</p>
    <a href="problem-detail.html?id=${p.id}" class="btn btn-primary btn-sm">
      <i class="fa-solid fa-code"></i> Solve Today's Challenge
    </a>
  `;
}

/* ── Sidebar ── */
function initSidebar() {
  const toggle = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  if (!toggle || !sidebar) return;

  toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  });
}
