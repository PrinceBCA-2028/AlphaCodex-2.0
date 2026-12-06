/* ============================================================
   AlphaCodex 2.0 — Problems List Logic (problems.js)
   ============================================================ */
'use strict';

const PAGE_SIZE = 25;
let currentPage = 1;
let filteredProblems = [];

document.addEventListener('DOMContentLoaded', () => {
  if (typeof PROBLEMS === 'undefined') {
    console.error('PROBLEMS dataset not loaded');
    return;
  }

  // Read URL params
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang') || '';
  const urlDiff = params.get('difficulty') || '';
  const urlTopic = params.get('topic') || '';

  // Set initial filter values from URL
  if (urlLang && document.getElementById('filter-lang')) {
    const sel = document.getElementById('filter-lang');
    for (let o of sel.options) if (o.value === urlLang) o.selected = true;
  }
  if (urlDiff && document.getElementById('filter-diff')) {
    const sel = document.getElementById('filter-diff');
    for (let o of sel.options) if (o.value === urlDiff) o.selected = true;
  }

  renderSidebar();
  applyFilters();

  // Filter listeners
  ['filter-search','filter-lang','filter-diff','filter-status','filter-sort'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', debounce(applyFilters, 250));
    el.addEventListener('change', applyFilters);
  });
});

/* ── Apply Filters ── */
function applyFilters() {
  const search = (document.getElementById('filter-search')?.value || '').toLowerCase().trim();
  const lang   = document.getElementById('filter-lang')?.value  || '';
  const diff   = document.getElementById('filter-diff')?.value  || '';
  const status = document.getElementById('filter-status')?.value || '';
  const sort   = document.getElementById('filter-sort')?.value  || 'id';

  const user = getCurrentUser();
  const solved = new Set(user?.solvedProblems || []);
  const attempted = new Set(getAttemptedProblems());
  const bookmarked = new Set(getBookmarkedProblems());

  filteredProblems = PROBLEMS.filter(p => {
    if (search && !p.title.toLowerCase().includes(search) && !(p.tags||[]).some(t => t.toLowerCase().includes(search))) return false;
    if (lang && !(p.language||[]).includes(lang) && p.topic !== lang) return false;
    if (diff && p.difficulty !== diff) return false;
    if (status === 'solved'   && !solved.has(p.id)) return false;
    if (status === 'unsolved' && solved.has(p.id))  return false;
    if (status === 'attempted' && !attempted.has(p.id)) return false;
    if (status === 'bookmarked' && !bookmarked.has(p.id)) return false;
    return true;
  });

  // Sort
  filteredProblems.sort((a, b) => {
    if (sort === 'id')           return a.id - b.id;
    if (sort === 'id-desc')      return b.id - a.id;
    if (sort === 'acceptance')   return b.acceptance - a.acceptance;
    if (sort === 'submissions')  return b.submissions - a.submissions;
    if (sort === 'difficulty') {
      const dMap = { Easy: 1, Medium: 2, Hard: 3 };
      return dMap[a.difficulty] - dMap[b.difficulty];
    }
    return a.id - b.id;
  });

  currentPage = 1;
  renderTable();
  renderStats();
}

/* ── Render Table ── */
function renderTable() {
  const tbody = document.getElementById('problems-tbody');
  if (!tbody) return;

  const user = getCurrentUser();
  const solved = new Set(user?.solvedProblems || []);

  const start = (currentPage - 1) * PAGE_SIZE;
  const end   = start + PAGE_SIZE;
  const page  = filteredProblems.slice(start, end);

  if (page.length === 0) {
    tbody.innerHTML = `
      <tr><td colspan="7">
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3>No problems found</h3>
          <p>Try adjusting your filters</p>
        </div>
      </td></tr>
    `;
    renderPagination();
    return;
  }

  tbody.innerHTML = page.map(p => {
    const isSolved = solved.has(p.id);
    return `
      <tr onclick="location.href='problem-detail.html?id=${p.id}'">
        <td>
          ${isSolved
            ? '<i class="fa-solid fa-check-circle solved-check" title="Solved"></i>'
            : '<span style="color:var(--text-faint);font-size:.8rem;">' + p.id + '</span>'}
        </td>
        <td class="problem-title-cell">${sanitize(p.title)}</td>
        <td>${getDifficultyBadge(p.difficulty)}</td>
        <td style="max-width:140px;">
          ${(p.language||[]).filter(l => ['C','C++','Java','Python','JavaScript','TypeScript','C#','PHP','Go','Rust','Kotlin','Swift'].includes(l)).slice(0,3).map(l => `<span class="chip" style="font-size:.7rem;padding:.15rem .5rem;">${sanitize(l)}</span>`).join(' ') || '<span style="font-size:.72rem;color:var(--text-muted);">Topic-specific</span>'}
        </td>
        <td style="max-width:120px;">
          ${(p.tags||[]).slice(0,2).map(t => `<span class="tag">${t}</span>`).join(' ')}
        </td>
        <td style="white-space:nowrap;">
          <span style="font-size:.75rem;color:var(--text-muted);">Unavailable</span>
        </td>
        <td>
          <div style="display:flex;gap:.35rem;">
            <button class="btn btn-sm btn-ghost" title="Toggle bookmark"
              onclick="event.stopPropagation(); toggleBookmark(${p.id}); renderTable();">
              <i class="fa-regular fa-bookmark"></i>
            </button>
            <a href="problem-detail.html?id=${p.id}" class="btn btn-sm ${isSolved ? 'btn-secondary' : 'btn-primary'}"
               onclick="event.stopPropagation()">
              ${isSolved ? '<i class="fa-solid fa-eye"></i> Review' : '<i class="fa-solid fa-code"></i> Solve'}
            </a>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  renderPagination();
}

/* ── Render Pagination ── */
function renderPagination() {
  const wrap = document.getElementById('pagination');
  const info = document.getElementById('pagination-info');
  if (!wrap) return;

  const total = filteredProblems.length;
  const pages = Math.ceil(total / PAGE_SIZE);
  const start = (currentPage - 1) * PAGE_SIZE + 1;
  const end   = Math.min(currentPage * PAGE_SIZE, total);

  if (info) info.textContent = total > 0 ? `Showing ${start}–${end} of ${total} problems` : 'No problems found';

  if (pages <= 1) { wrap.innerHTML = ''; return; }

  const makeBtn = (label, page, disabled = false, active = false) =>
    `<button class="page-btn${active ? ' active' : ''}" ${disabled ? 'disabled' : ''} onclick="goToPage(${page})">${label}</button>`;

  let html = makeBtn('<i class="fa-solid fa-chevron-left"></i>', currentPage - 1, currentPage === 1);

  // Show first page, ellipsis, current range, ellipsis, last page
  const range = [];
  for (let p = Math.max(1, currentPage - 2); p <= Math.min(pages, currentPage + 2); p++) range.push(p);

  if (range[0] > 1) {
    html += makeBtn('1', 1);
    if (range[0] > 2) html += '<span class="page-btn" style="cursor:default;">…</span>';
  }
  range.forEach(p => html += makeBtn(p, p, false, p === currentPage));
  if (range[range.length - 1] < pages) {
    if (range[range.length - 1] < pages - 1) html += '<span class="page-btn" style="cursor:default;">…</span>';
    html += makeBtn(pages, pages);
  }

  html += makeBtn('<i class="fa-solid fa-chevron-right"></i>', currentPage + 1, currentPage === pages);
  wrap.innerHTML = html;
}

function goToPage(p) {
  const pages = Math.ceil(filteredProblems.length / PAGE_SIZE);
  if (p < 1 || p > pages) return;
  currentPage = p;
  renderTable();
  document.getElementById('problems-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ── Render Stats Strip ── */
function renderStats() {
  const totalEl = document.getElementById('stat-total');
  const easyEl  = document.getElementById('stat-easy');
  const medEl   = document.getElementById('stat-medium');
  const hardEl  = document.getElementById('stat-hard');

  const easy   = filteredProblems.filter(p => p.difficulty === 'Easy').length;
  const medium = filteredProblems.filter(p => p.difficulty === 'Medium').length;
  const hard   = filteredProblems.filter(p => p.difficulty === 'Hard').length;

  if (totalEl) totalEl.textContent = filteredProblems.length;
  if (easyEl)  easyEl.textContent  = easy;
  if (medEl)   medEl.textContent   = medium;
  if (hardEl)  hardEl.textContent  = hard;
}

/* ── Render Sidebar ── */
function renderSidebar() {
  renderLangChips();
  renderTagCloud();
  renderDiffStats();
}

function renderLangChips() {
  const container = document.getElementById('lang-chips');
  if (!container) return;

  const langs = ['C','C++','Java','Python','JavaScript','TypeScript','C#','PHP','Go','Rust','Kotlin','Swift'];
  container.innerHTML = langs.map(l =>
    `<span class="chip" onclick="setLangFilter('${l}')">${l}</span>`
  ).join('');
}

function setLangFilter(lang) {
  const sel = document.getElementById('filter-lang');
  if (sel) { sel.value = lang; applyFilters(); }
}

function renderTagCloud() {
  const container = document.getElementById('tag-cloud');
  if (!container) return;

  const tagCounts = {};
  PROBLEMS.forEach(p => (p.tags||[]).forEach(t => { tagCounts[t] = (tagCounts[t] || 0) + 1; }));
  const topTags = Object.entries(tagCounts).sort((a,b) => b[1]-a[1]).slice(0,20);

  container.innerHTML = topTags.map(([t, c]) =>
    `<span class="tag" onclick="searchTag('${t}')" title="${c} problems">${t}</span>`
  ).join('');
}

function searchTag(tag) {
  const inp = document.getElementById('filter-search');
  if (inp) { inp.value = tag; applyFilters(); }
}

function renderDiffStats() {
  const container = document.getElementById('diff-stats');
  if (!container) return;

  const easy   = PROBLEMS.filter(p => p.difficulty === 'Easy').length;
  const medium = PROBLEMS.filter(p => p.difficulty === 'Medium').length;
  const hard   = PROBLEMS.filter(p => p.difficulty === 'Hard').length;
  const total  = PROBLEMS.length;

  container.innerHTML = `
    <div class="diff-stat-row" onclick="setDiffFilter('Easy')" style="cursor:pointer;">
      <span class="badge badge-easy">Easy</span>
      <span style="font-weight:600;">${easy}</span>
      <div class="progress-bar-wrap" style="width:60px;height:5px;">
        <div class="progress-bar progress-bar-success" style="width:${(easy/total*100).toFixed(0)}%;"></div>
      </div>
    </div>
    <div class="diff-stat-row" onclick="setDiffFilter('Medium')" style="cursor:pointer;">
      <span class="badge badge-medium">Medium</span>
      <span style="font-weight:600;">${medium}</span>
      <div class="progress-bar-wrap" style="width:60px;height:5px;">
        <div class="progress-bar progress-bar-warning" style="width:${(medium/total*100).toFixed(0)}%;"></div>
      </div>
    </div>
    <div class="diff-stat-row" onclick="setDiffFilter('Hard')" style="cursor:pointer;">
      <span class="badge badge-hard">Hard</span>
      <span style="font-weight:600;">${hard}</span>
      <div class="progress-bar-wrap" style="width:60px;height:5px;">
        <div class="progress-bar progress-bar-danger" style="width:${(hard/total*100).toFixed(0)}%;"></div>
      </div>
    </div>
  `;
}

function setDiffFilter(diff) {
  const sel = document.getElementById('filter-diff');
  if (sel) { sel.value = diff; applyFilters(); }
}
