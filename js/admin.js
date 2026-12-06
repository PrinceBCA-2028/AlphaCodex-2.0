'use strict';

document.addEventListener('DOMContentLoaded', async () => {
  if (!await requireAdmin()) return;
  const metrics = document.getElementById('admin-metrics');
  if (metrics) {
    metrics.innerHTML = `
      <div class="metric-card"><div class="metric-value">${typeof PROBLEMS !== 'undefined' ? PROBLEMS.length : 0}</div><div class="metric-label">Problems Available</div></div>
      <div class="metric-card"><div class="metric-value">0</div><div class="metric-label">Real Users (not configured)</div></div>
      <div class="metric-card"><div class="metric-value">0</div><div class="metric-label">Real Submissions (not configured)</div></div>`;
  }
  ['users-tbody','problems-admin-tbody','submissions-tbody','analytics-charts'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--text-muted);">Unavailable: secure backend not configured</td></tr>';
  });
});
