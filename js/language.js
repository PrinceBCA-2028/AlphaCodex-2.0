'use strict';

const LANGUAGE_INFO = {
  'C': { short: 'C', description: 'A foundational systems programming language used for operating systems, embedded systems, and performance-critical software.', color: '#a8b9cc' },
  'C++': { short: 'C++', description: 'A high-performance language for systems software, competitive programming, game development, and large applications.', color: '#00599c' },
  'Java': { short: 'Java', description: 'A portable, object-oriented language widely used for enterprise applications, Android development, and backend systems.', color: '#b07219' },
  'Python': { short: 'Python', description: 'A readable general-purpose language used for scripting, data science, automation, web services, and backend development.', color: '#3572a5' },
  'JavaScript': { short: 'JS', description: 'The primary language of the web, used for interactive interfaces, Node.js services, and full-stack applications.', color: '#f7df1e' },
  'TypeScript': { short: 'TS', description: 'A typed superset of JavaScript that helps large applications catch errors while keeping JavaScript interoperability.', color: '#3178c6' },
  'C#': { short: 'C#', description: 'A modern object-oriented language used with .NET for web, desktop, cloud, and game development.', color: '#9b4f96' },
  'PHP': { short: 'PHP', description: 'A server-side language commonly used for dynamic websites and web application backends.', color: '#8993be' },
  'Go': { short: 'Go', description: 'A compiled language designed by Google for efficient, maintainable backend, cloud, and concurrent systems.', color: '#00add8' },
  'Rust': { short: 'Rust', description: 'A systems language focused on memory safety, concurrency, and reliable high-performance software.', color: '#dea584' },
  'Kotlin': { short: 'Kotlin', description: 'A concise modern JVM language used for Android applications and backend services.', color: '#7f52ff' },
  'Swift': { short: 'Swift', description: 'A modern language for Apple platform applications and safe, expressive software development.', color: '#f05138' },
};

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const requested = (params.get('lang') || '').trim();
  const language = Object.keys(LANGUAGE_INFO).find(
    name => name.toLowerCase() === requested.toLowerCase()
  );

  if (!language) {
    renderInvalidLanguage(requested);
    return;
  }

  renderLanguage(language);

  const search = document.getElementById('language-search');
  const difficulty = document.getElementById('language-difficulty');
  search.addEventListener('input', debounce(() => renderLanguageProblems(language), 200));
  difficulty.addEventListener('change', () => renderLanguageProblems(language));
  renderLanguageProblems(language);
});

function renderInvalidLanguage(requested) {
  document.title = 'Language Not Found — AlphaCodex 2.0';
  document.getElementById('language-header').innerHTML = `
    <h1>Language Not Found</h1>
    <p style="margin-top:.5rem;">${requested ? `No language matches "${sanitize(requested)}".` : 'No language was selected.'}</p>`;
  document.getElementById('language-count').textContent = '';
  document.getElementById('language-problems').innerHTML = `
    <div class="empty-state">
      <div class="empty-icon"><i class="fa-solid fa-language"></i></div>
      <h3>Choose a supported language</h3>
      <a href="index.html#languages" class="btn btn-primary btn-sm">Back to Languages</a>
    </div>`;
}

function renderLanguage(language) {
  const info = LANGUAGE_INFO[language];
  document.title = `${language} Problems — AlphaCodex 2.0`;
  document.getElementById('language-header').innerHTML = `
    <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
      <div class="lang-icon" style="width:64px;height:64px;border-radius:var(--radius-md);background:var(--bg-tertiary);display:flex;align-items:center;justify-content:center;font-size:1.35rem;font-weight:800;color:${info.color};">${sanitize(info.short)}</div>
      <div>
        <h1 style="font-size:2rem;">${sanitize(language)} Problems</h1>
        <p style="max-width:700px;margin-top:.35rem;">${sanitize(info.description)}</p>
      </div>
    </div>`;
}

function renderLanguageProblems(language) {
  const container = document.getElementById('language-problems');
  const count = document.getElementById('language-count');
  const search = document.getElementById('language-search').value.trim().toLowerCase();
  const difficulty = document.getElementById('language-difficulty').value;

  if (typeof PROBLEMS === 'undefined') {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
        <h3>Problems unavailable</h3>
        <p>The problem dataset could not be loaded.</p>
      </div>`;
    count.textContent = '';
    return;
  }

  const problems = PROBLEMS.filter(problem => {
    const matchesLanguage = (problem.language || []).includes(language);
    const matchesSearch = !search ||
      problem.title.toLowerCase().includes(search) ||
      (problem.description || '').toLowerCase().includes(search) ||
      (problem.tags || []).some(tag => tag.toLowerCase().includes(search));
    const matchesDifficulty = !difficulty || problem.difficulty === difficulty;
    return matchesLanguage && matchesSearch && matchesDifficulty;
  });

  count.textContent = `${problems.length} ${problems.length === 1 ? 'problem' : 'problems'} available`;

  if (!problems.length) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-box-open"></i></div>
        <h3>No matching problems</h3>
        <p>${search || difficulty ? 'Try changing the search or difficulty filter.' : `No structured ${sanitize(language)} problems are currently available.`}</p>
        <a href="problems.html" class="btn btn-secondary btn-sm">Browse All Problems</a>
      </div>`;
    return;
  }

  container.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1rem;">
      ${problems.map(problem => `
        <article class="feature-card" style="cursor:default;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:.75rem;margin-bottom:.75rem;">
            ${getDifficultyBadge(problem.difficulty)}
            <span style="font-size:.75rem;color:var(--text-muted);">#${problem.id}</span>
          </div>
          <h3 style="font-size:1.05rem;margin-bottom:.5rem;">${sanitize(problem.title)}</h3>
          <p style="font-size:.85rem;line-height:1.65;margin-bottom:1rem;">${sanitize((problem.description || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0,150))}${(problem.description || '').length > 150 ? '...' : ''}</p>
          <a href="problem-detail.html?id=${problem.id}" class="btn btn-primary btn-sm">
            <i class="fa-solid fa-code"></i> Start Solving
          </a>
        </article>
      `).join('')}
    </div>`;
}
