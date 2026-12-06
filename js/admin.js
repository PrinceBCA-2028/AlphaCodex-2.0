/* ============================================================
   AlphaCodex 2.0 — Admin Panel Logic (admin.js)
   ============================================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  requireAdmin();
  initAdminNav();
  renderMetrics();
  renderBarChart();
  renderUsersTable();
  renderProblemsTable();
  renderSubmissionsTable();
  renderAnalytics();
  initProblemModal();
});

/* ── Navigation ── */
function initAdminNav() {
  const navItems = document.querySelectorAll('.admin-nav-item[data-section]');
  const sections = document.querySelectorAll('.admin-section');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navItems.forEach(n => n.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));
      item.classList.add('active');
      const sec = document.getElementById('section-' + item.dataset.section);
      if (sec) sec.classList.add('active');
    });
  });
}

/* ── Metrics ── */
function renderMetrics() {
  const users = getAllUsers();
  const subs = Storage.get('alphacodex_submissions') || [];

  const totalUsers = users.filter(u => u.role !== 'admin').length;
  const totalProblems = typeof PROBLEMS !== 'undefined' ? PROBLEMS.length : 100;
  const totalSubs = subs.length + 2300; // add mock baseline
  const dau = Math.floor(totalUsers * 0.3) + Math.floor(Math.random() * 5);

  const metrics = [
    { icon: '👥', bg: 'rgba(99,102,241,.15)', value: totalUsers, label: 'Total Users', change: '+12 this week' },
    { icon: '🧩', bg: 'rgba(16,185,129,.15)', value: totalProblems + 900, label: 'Total Problems', change: '+25 added' },
    { icon: '📨', bg: 'rgba(245,158,11,.15)', value: totalSubs, label: 'Submissions', change: '+340 today' },
    { icon: '⚡', bg: 'rgba(34,211,238,.15)',  value: dau, label: 'Active Today', change: 'Real-time' },
  ];

  const container = document.getElementById('admin-metrics');
  if (!container) return;
  container.innerHTML = metrics.map(m => `
    <div class="metric-card">
      <div class="metric-icon" style="background:${m.bg};font-size:1.5rem;">${m.icon}</div>
      <div class="metric-value">${formatNumber(m.value)}</div>
      <div class="metric-label">${m.label}</div>
      <div class="metric-change"><i class="fa-solid fa-arrow-trend-up"></i> ${m.change}</div>
    </div>
  `).join('');
}

/* ── Bar Chart ── */
function renderBarChart() {
  const container = document.getElementById('submissions-chart');
  if (!container) return;

  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const values = [120, 185, 97, 210, 165, 240, 180];
  const max = Math.max(...values);

  container.innerHTML = `
    <div class="bar-chart-wrap">
      ${values.map((v, i) => `
        <div class="bar-chart-bar" style="height:${(v/max*100).toFixed(0)}%;" title="${days[i]}: ${v} submissions"></div>
      `).join('')}
    </div>
    <div class="bar-chart-labels">
      ${days.map(d => `<span>${d}</span>`).join('')}
    </div>
  `;
}

/* ── Users Table ── */
let userSearch = '';

function renderUsersTable() {
  const tbody = document.getElementById('users-tbody');
  if (!tbody) return;

  let users = getAllUsers().filter(u => u.role !== 'admin');
  if (userSearch) {
    users = users.filter(u =>
      u.name.toLowerCase().includes(userSearch) ||
      u.email.toLowerCase().includes(userSearch) ||
      u.username.toLowerCase().includes(userSearch)
    );
  }

  tbody.innerHTML = users.map(u => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:.6rem;">
          <div class="avatar avatar-sm" style="${getAvatarStyle(u.username)}">${getAvatarInitial(u.name)}</div>
          <div>
            <div style="font-weight:500;font-size:.85rem;">${sanitize(u.name)}</div>
            <div style="font-size:.75rem;color:var(--text-muted);">@${sanitize(u.username)}</div>
          </div>
        </div>
      </td>
      <td style="font-size:.85rem;">${sanitize(u.email)}</td>
      <td style="font-size:.8rem;color:var(--text-muted);">${formatDate(u.joined)}</td>
      <td style="font-weight:600;">${u.solved || 0}</td>
      <td>
        <span style="display:flex;align-items:center;font-size:.8rem;">
          <span class="status-dot status-active"></span> Active
        </span>
      </td>
      <td>
        <div class="action-btns">
          <button class="action-btn action-view" onclick="viewUser(${u.id})">View</button>
          <button class="action-btn action-ban" onclick="banUser(${u.id},'${sanitize(u.name)}')">Ban</button>
          <button class="action-btn action-del" onclick="deleteUser(${u.id},'${sanitize(u.name)}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--text-muted);">No users found</td></tr>';
}

function searchUsers(val) {
  userSearch = val.toLowerCase();
  renderUsersTable();
}

function viewUser(id) {
  const users = getAllUsers();
  const u = users.find(x => x.id === id);
  if (!u) return;
  showToast(`Viewing user: ${u.name} (${u.email}) — ${u.solved} problems solved`, 'info', 4000);
}

function banUser(id, name) {
  if (confirm(`Ban user "${name}"? They won't be able to login.`)) {
    showToast(`User "${name}" has been banned.`, 'warning');
  }
}

function deleteUser(id, name) {
  if (confirm(`Permanently delete user "${name}"? This cannot be undone!`)) {
    const users = getAllUsers().filter(u => u.id !== id);
    Storage.set('alphacodex_users', users);
    showToast(`User "${name}" deleted.`, 'error');
    renderUsersTable();
    renderMetrics();
  }
}

/* ── Problems Table ── */
let problemSearch = '';

function renderProblemsTable() {
  const tbody = document.getElementById('problems-admin-tbody');
  if (!tbody || typeof PROBLEMS === 'undefined') return;

  let probs = PROBLEMS;
  if (problemSearch) {
    probs = probs.filter(p =>
      p.title.toLowerCase().includes(problemSearch) ||
      p.topic.toLowerCase().includes(problemSearch)
    );
  }

  tbody.innerHTML = probs.slice(0, 50).map(p => `
    <tr>
      <td style="font-family:var(--font-code);color:var(--text-muted);font-size:.8rem;">#${p.id}</td>
      <td style="font-weight:500;font-size:.875rem;">${sanitize(p.title)}</td>
      <td>${getDifficultyBadge(p.difficulty)}</td>
      <td style="font-size:.8rem;">${(p.language||[]).slice(0,2).map(l=>`<span class="chip" style="font-size:.7rem;">${l}</span>`).join(' ')}</td>
      <td style="font-size:.8rem;color:var(--text-muted);">${p.topic}</td>
      <td style="font-size:.8rem;">${p.acceptance}%</td>
      <td>
        <div class="action-btns">
          <button class="action-btn action-edit" onclick="editProblem(${p.id})"><i class="fa-solid fa-pen"></i></button>
          <button class="action-btn action-del" onclick="deleteProblem(${p.id},'${sanitize(p.title).replace(/'/g,"\\'")}')"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function searchProblems(val) {
  problemSearch = val.toLowerCase();
  renderProblemsTable();
}

function editProblem(id) {
  showToast(`Edit problem #${id} — full editor would open here`, 'info');
}

function deleteProblem(id, title) {
  if (confirm(`Delete problem "${title}"?`)) {
    showToast(`Problem "${title}" deleted (demo — no real deletion)`, 'warning');
  }
}

/* ── Submissions Table ── */
function renderSubmissionsTable() {
  const tbody = document.getElementById('submissions-tbody');
  if (!tbody) return;

  const users = getAllUsers();
  const statuses = ['Accepted','Wrong Answer','Accepted','Time Limit Exceeded','Accepted','Runtime Error','Accepted'];
  const langs = ['JavaScript','Python','Java','C++','SQL','Go'];

  const mockRows = Array.from({ length: 20 }, (_, i) => {
    const u = users[Math.floor(Math.random() * users.length)];
    const p = typeof PROBLEMS !== 'undefined' ? PROBLEMS[Math.floor(Math.random() * PROBLEMS.length)] : { id: i+1, title: 'Problem ' + (i+1) };
    const status = statuses[i % statuses.length];
    const lang = langs[i % langs.length];
    const d = new Date();
    d.setMinutes(d.getMinutes() - i * 7);
    const statusColor = status === 'Accepted' ? 'var(--color-success)' : status.includes('Wrong') ? 'var(--color-danger)' : 'var(--color-warning)';

    return `
      <tr>
        <td style="font-size:.8rem;color:var(--text-muted);">${timeAgo(d.toISOString())}</td>
        <td style="font-size:.85rem;font-weight:500;">${sanitize(u?.name || 'User')}</td>
        <td style="font-size:.85rem;">${sanitize(p.title)}</td>
        <td><span class="chip" style="font-size:.7rem;">${lang}</span></td>
        <td><span style="color:${statusColor};font-size:.8rem;font-weight:600;">${status}</span></td>
        <td style="font-size:.8rem;color:var(--text-muted);">${Math.floor(Math.random()*80)+15}ms</td>
      </tr>
    `;
  });

  tbody.innerHTML = mockRows.join('');
}

/* ── Analytics ── */
function renderAnalytics() {
  const container = document.getElementById('analytics-charts');
  if (!container) return;

  const langs = ['JavaScript','Python','Java','C++','SQL','Go','TypeScript'];
  const counts = [320,280,210,180,120,85,65];
  const total = counts.reduce((a,b) => a+b, 0);
  const colors = ['#f7df1e','#3572a5','#b07219','#00599c','#336791','#00add8','#3178c6'];

  container.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;">
      <div class="widget" style="background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-lg);">
        <div class="widget-header" style="padding:1.25rem 1.5rem;border-bottom:1px solid var(--border-color);">
          <h3>Language Distribution</h3>
        </div>
        <div style="padding:1.25rem 1.5rem;">
          ${langs.map((l, i) => `
            <div style="margin-bottom:.85rem;">
              <div style="display:flex;justify-content:space-between;font-size:.82rem;margin-bottom:.3rem;">
                <span style="font-weight:500;">${l}</span>
                <span style="color:var(--text-muted);">${((counts[i]/total)*100).toFixed(0)}%</span>
              </div>
              <div class="progress-bar-wrap" style="height:7px;">
                <div class="progress-bar" style="width:${(counts[i]/total*100).toFixed(0)}%;background:${colors[i]};"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="widget" style="background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-lg);">
        <div class="widget-header" style="padding:1.25rem 1.5rem;border-bottom:1px solid var(--border-color);">
          <h3>Difficulty Distribution</h3>
        </div>
        <div style="padding:1.25rem 1.5rem;">
          <div style="display:flex;align-items:center;gap:1.5rem;margin-bottom:1.5rem;">
            <div style="text-align:center;flex:1;">
              <div style="font-size:2rem;font-weight:800;color:var(--color-success);">40%</div>
              <div style="font-size:.8rem;color:var(--text-muted);">Easy</div>
            </div>
            <div style="text-align:center;flex:1;">
              <div style="font-size:2rem;font-weight:800;color:var(--color-warning);">40%</div>
              <div style="font-size:.8rem;color:var(--text-muted);">Medium</div>
            </div>
            <div style="text-align:center;flex:1;">
              <div style="font-size:2rem;font-weight:800;color:var(--color-danger);">20%</div>
              <div style="font-size:.8rem;color:var(--text-muted);">Hard</div>
            </div>
          </div>
          <div style="height:20px;border-radius:var(--radius-full);overflow:hidden;display:flex;">
            <div style="width:40%;background:var(--color-success);"></div>
            <div style="width:40%;background:var(--color-warning);"></div>
            <div style="width:20%;background:var(--color-danger);"></div>
          </div>
        </div>
      </div>
      <div class="widget" style="background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-lg);">
        <div class="widget-header" style="padding:1.25rem 1.5rem;border-bottom:1px solid var(--border-color);">
          <h3>Weekly Submissions</h3>
        </div>
        <div style="padding:1.25rem 1.5rem;" id="admin-weekly-chart"></div>
      </div>
    </div>
  `;

  // Render weekly chart
  const weeklyChart = document.getElementById('admin-weekly-chart');
  if (weeklyChart) {
    const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    const vals = [110, 195, 85, 230, 175, 260, 190];
    const mx = Math.max(...vals);
    weeklyChart.innerHTML = `
      <div class="bar-chart-wrap">
        ${vals.map((v,i) => `<div class="bar-chart-bar" style="height:${(v/mx*100).toFixed(0)}%;background:linear-gradient(to top,var(--color-danger),var(--color-warning));" title="${days[i]}: ${v}"></div>`).join('')}
      </div>
      <div class="bar-chart-labels">${days.map(d => `<span>${d}</span>`).join('')}</div>
    `;
  }
}

/* ── Problem Modal ── */
function initProblemModal() {
  const form = document.getElementById('add-problem-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Problem saved! (Demo mode — not persisted)', 'success');
    closeModal('add-problem-modal');
  });
}

function openAddProblem() {
  openModal('add-problem-modal');
}
