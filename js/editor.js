/* ============================================================
   AlphaCodex 2.0 — Problem Detail / Editor Logic (editor.js)
   ============================================================ */
'use strict';

let editor = null;
let currentProblem = null;
let currentLang = 'javascript';

const LANG_MODES = {
  javascript: 'javascript',
  python:     'python',
  java:       'text/x-java',
  'c++':      'text/x-c++src',
  c:          'text/x-csrc',
  typescript: 'text/typescript',
  go:         'text/x-go',
  rust:       'text/x-rustsrc',
  php:        'text/x-php',
  swift:      'text/x-swift',
  kotlin:     'text/x-kotlin',
  csharp:     'text/x-csharp',
};

const LANG_TEMPLATES = {
  javascript: '// JavaScript Solution\nfunction solution() {\n  // Write your code here\n}\n',
  python:     '# Python Solution\ndef solution():\n    # Write your code here\n    pass\n',
  java:       '// Java Solution\npublic class Solution {\n    public void solution() {\n        // Write your code here\n    }\n}\n',
  'c++':      '// C++ Solution\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Write your code here\n    return 0;\n}\n',
  c:          '// C Solution\n#include <stdio.h>\n\nint main() {\n    // Write your code here\n    return 0;\n}\n',
  typescript: '// TypeScript Solution\nfunction solution(): void {\n    // Write your code here\n}\n',
  go:         '// Go Solution\npackage main\n\nfunc solution() {\n    // Write your code here\n}\n',
  php:        '<?php\n// PHP Solution\nfunction solution() {\n    // Write your code here\n}\n',
  rust:       'fn solution() {\n    // Write your code here\n}\n\nfn main() {\n    solution();\n}\n',
  csharp:     'using System;\n\nclass Solution {\n    static void Main() {\n        // Write your code here\n    }\n}\n',
  kotlin:     'fun solution() {\n    // Write your code here\n}\n\nfun main() {\n    solution()\n}\n',
  swift:      'func solution() {\n    // Write your code here\n}\n',
};

document.addEventListener('DOMContentLoaded', () => {
  const id = getParam('id');
  if (!id || typeof PROBLEMS === 'undefined') {
    document.getElementById('problem-container').innerHTML = '<div style="padding:3rem;text-align:center;"><h2>Problem not found</h2><a href="problems.html" class="btn btn-primary">Back to Problems</a></div>';
    return;
  }

  currentProblem = PROBLEMS.find(p => p.id === parseInt(id));
  if (!currentProblem) {
    document.getElementById('problem-container').innerHTML = '<div style="padding:3rem;text-align:center;"><h2>Problem #' + id + ' not found</h2><a href="problems.html" class="btn btn-primary">Browse Problems</a></div>';
    return;
  }

  renderProblem(currentProblem);
  initEditor();
  initLangSelector();
  initTabs('[data-tabs]');
  updateNavigation(currentProblem);
});

/* ── Render Problem ── */
function renderProblem(p) {
  document.title = p.title + ' — AlphaCodex 2.0';

  // Header
  const header = document.getElementById('problem-header');
  if (header) {
    header.innerHTML = `
      <div style="display:flex;align-items:center;gap:.75rem;flex-wrap:wrap;margin-bottom:.5rem;">
        <span style="font-size:.85rem;color:var(--text-muted);">#${p.id}</span>
        ${getDifficultyBadge(p.difficulty)}
        ${(p.tags||[]).map(t => `<span class="chip" style="font-size:.72rem;">${t}</span>`).join('')}
        ${(p.language||[]).filter(l => ['C','C++','Java','Python','JavaScript','TypeScript','C#','PHP','Go','Rust','Kotlin','Swift'].includes(l)).map(l => `<span class="chip" style="font-size:.72rem;border-color:rgba(34,211,238,.3);color:var(--color-accent);">${sanitize(l)}</span>`).join('')}
      </div>
      <h1 style="font-size:1.5rem;margin-bottom:.5rem;">${sanitize(p.title)}</h1>
      <div style="font-size:.8rem;color:var(--text-muted);"><i class="fa-solid fa-tag"></i> ${sanitize(p.topic || 'DSA')}</div>
    `;
  }

  // Description
  const desc = document.getElementById('problem-description');
  if (desc) {
    let html = `<div style="font-size:.9rem;line-height:1.75;color:var(--text-secondary);">${p.description}</div>`;

    // Examples
    if (p.examples && p.examples.length) {
      html += `<div style="margin-top:1.5rem;"><h4 style="margin-bottom:.75rem;font-size:.95rem;">Examples</h4>`;
      p.examples.forEach((ex, i) => {
        html += `
          <div style="background:var(--bg-tertiary);border:1px solid var(--border-color);border-radius:var(--radius-md);padding:1rem;margin-bottom:.75rem;">
            <div style="font-size:.8rem;color:var(--text-muted);margin-bottom:.5rem;font-weight:600;">Example ${i+1}</div>
            <div style="font-size:.85rem;font-family:var(--font-code);margin-bottom:.35rem;">
              <span style="color:var(--text-muted);">Input:</span>
              <span style="color:var(--color-accent);margin-left:.4rem;">${sanitize(ex.input)}</span>
            </div>
            <div style="font-size:.85rem;font-family:var(--font-code);margin-bottom:.35rem;">
              <span style="color:var(--text-muted);">Output:</span>
              <span style="color:var(--color-success);margin-left:.4rem;">${sanitize(ex.output)}</span>
            </div>
            ${ex.explanation ? `<div style="font-size:.82rem;color:var(--text-muted);margin-top:.4rem;"><span style="font-weight:600;">Explanation:</span> ${sanitize(ex.explanation)}</div>` : ''}
          </div>
        `;
      });
      html += `</div>`;
    }

    // Constraints
    if (p.constraints && p.constraints.length) {
      html += `<div style="margin-top:1.25rem;"><h4 style="margin-bottom:.6rem;font-size:.95rem;">Constraints</h4><ul style="font-size:.85rem;color:var(--text-secondary);list-style:disc;padding-left:1.25rem;line-height:1.9;">`;
      p.constraints.forEach(c => html += `<li><code style="font-family:var(--font-code);font-size:.8rem;background:var(--bg-tertiary);padding:.1rem .4rem;border-radius:3px;">${sanitize(c)}</code></li>`);
      html += `</ul></div>`;
    }

    desc.innerHTML = html;
  }

  // Hints
  const hintsContainer = document.getElementById('hints-container');
  if (hintsContainer && p.hints && p.hints.length) {
    hintsContainer.innerHTML = p.hints.map((h, i) => `
      <div style="background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.2);border-radius:var(--radius-md);padding:.875rem 1rem;margin-bottom:.75rem;">
        <div style="font-size:.8rem;font-weight:600;color:var(--color-warning);margin-bottom:.3rem;">Hint ${i+1}</div>
        <div style="font-size:.875rem;color:var(--text-secondary);">${sanitize(h)}</div>
      </div>
    `).join('');
  }

  // Solution tab
  const solutionContainer = document.getElementById('solution-container');
  if (solutionContainer && p.solution) {
    const user = getCurrentUser();
    const solved = new Set(user?.solvedProblems || []);

    if (!solved.has(p.id)) {
      solutionContainer.innerHTML = `
        <div style="text-align:center;padding:3rem;">
          <div style="font-size:3rem;margin-bottom:1rem;">🔒</div>
          <h3>Solution Locked</h3>
          <p style="color:var(--text-muted);margin:.75rem 0 1.5rem;">Solve this problem first to unlock the editorial solution.</p>
          <button onclick="submitCode()" class="btn btn-primary"><i class="fa-solid fa-code"></i> Submit Your Solution</button>
        </div>
      `;
    } else {
      renderSolution(p);
    }
  }
}

function renderSolution(p) {
  const container = document.getElementById('solution-container');
  if (!container || !p.solution) return;

  const langs = Object.keys(p.solution);
  const tabs = langs.map((l, i) =>
    `<button class="tab-btn${i === 0 ? ' active' : ''}" data-sol-lang="${l}" onclick="showSolTab('${l}',this)">${l.toUpperCase()}</button>`
  ).join('');

  const panels = langs.map((l, i) => {
    const code = p.solution[l] || '';
    return `
      <div class="sol-panel${i === 0 ? '' : ' hidden'}" id="sol-panel-${l}">
        <div class="code-block" style="margin-top:1rem;">
          <div class="code-block-header">
            <span>${l}</span>
            <button class="copy-btn" onclick="copyCode(this,'sol-code-${l}')">
              <i class="fa-regular fa-copy"></i> Copy
            </button>
          </div>
          <pre id="sol-code-${l}"><code>${sanitize(code)}</code></pre>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div style="border-bottom:1px solid var(--border-color);display:flex;gap:.25rem;">${tabs}</div>
    ${panels}
    <div style="margin-top:1.5rem;padding:1rem;background:rgba(16,185,129,.06);border:1px solid rgba(16,185,129,.2);border-radius:var(--radius-md);">
      <h4 style="color:var(--color-success);margin-bottom:.5rem;"><i class="fa-solid fa-lightbulb"></i> Approach</h4>
      <p style="font-size:.875rem;color:var(--text-secondary);">
        This solution uses a ${(p.tags||['optimal'])[0]} approach. 
        The key insight is to ${p.hints?.[0] || 'break the problem into smaller subproblems'}.
      </p>
    </div>
  `;
}

function showSolTab(lang, btn) {
  document.querySelectorAll('.sol-panel').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('[data-sol-lang]').forEach(el => el.classList.remove('active'));
  const panel = document.getElementById('sol-panel-' + lang);
  if (panel) panel.classList.remove('hidden');
  if (btn) btn.classList.add('active');
}

/* ── Init CodeMirror Editor ── */
function initEditor() {
  const editorEl = document.getElementById('code-editor');
  if (!editorEl || typeof CodeMirror === 'undefined') {
    if (editorEl) {
      editorEl.innerHTML = '<textarea id="code-textarea" style="width:100%;height:400px;background:#0d1117;color:#e6edf3;font-family:var(--font-code);font-size:.85rem;padding:1rem;border:none;resize:none;outline:none;"></textarea>';
    }
    return;
  }

  editor = CodeMirror(editorEl, {
    value: LANG_TEMPLATES['javascript'],
    mode: 'javascript',
    theme: 'dracula',
    lineNumbers: true,
    lineWrapping: false,
    autoCloseBrackets: true,
    matchBrackets: true,
    indentUnit: 2,
    tabSize: 2,
    indentWithTabs: false,
    extraKeys: {
      'Tab': (cm) => cm.execCommand('indentMore'),
      'Shift-Tab': (cm) => cm.execCommand('indentLess'),
      'Ctrl-/': (cm) => cm.execCommand('toggleComment'),
    },
  });

  editor.setSize('100%', '100%');

  // Set initial code from problem solution
  if (currentProblem && currentProblem.solution && currentProblem.solution.js) {
    editor.setValue(currentProblem.solution.js.replace(/^\/\/ .*\n/, ''));
  }
}

/* ── Language Selector ── */
function initLangSelector() {
  const sel = document.getElementById('lang-selector');
  if (!sel) return;

  sel.addEventListener('change', function() {
    currentLang = this.value.toLowerCase();
    const mode = LANG_MODES[currentLang] || 'javascript';

    if (editor) {
      editor.setOption('mode', mode);
      // Load template or problem solution
      const solKey = currentLang === 'javascript' ? 'js' : currentLang;
      if (currentProblem?.solution?.[solKey]) {
        editor.setValue(currentProblem.solution[solKey]);
      } else {
        editor.setValue(LANG_TEMPLATES[currentLang] || '// Write your solution here\n');
      }
    }
  });
}

/* ── Run Code ── */
function runCode() {
  const output = document.getElementById('output-panel');
  if (!output) return;
  if (currentProblem) markProblemAttempted(currentProblem.id);
  output.style.display = 'block';
  output.innerHTML = `
    <div style="padding:.25rem;">
      <h3 style="font-size:.9rem;margin-bottom:.5rem;">Code execution unavailable</h3>
      <p style="font-size:.82rem;color:var(--text-muted);">Run and Submit require a sandboxed code execution service such as Judge0. No code was executed and no test result was generated.</p>
    </div>`;
  showToast('Execution unavailable until Judge0 is connected.', 'warning');
}

/* ── Submit Code ── */
function submitCode() {
  if (currentProblem) markProblemAttempted(currentProblem.id);
  const output = document.getElementById('output-panel');
  if (!output) return;
  output.style.display = 'block';
  output.innerHTML = `
    <div style="padding:.25rem;">
      <h3 style="font-size:.9rem;margin-bottom:.5rem;">Submission unavailable</h3>
      <p style="font-size:.82rem;color:var(--text-muted);">Secure submission requires account authentication and a sandboxed Judge0/backend integration. This attempt was recorded locally, but no solution was judged or marked solved.</p>
    </div>`;
  showToast('Submission unavailable until a secure execution backend is connected.', 'warning');
}

function showSolutionTab() {
  const tabs = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');
  tabs.forEach((t, i) => {
    if (t.textContent.trim() === 'Solution') {
      tabs.forEach(x => x.classList.remove('active'));
      panels.forEach(x => x.classList.remove('active'));
      t.classList.add('active');
      if (panels[i]) {
        panels[i].classList.add('active');
        renderSolution(currentProblem);
      }
    }
  });
}

/* ── Editor Helpers ── */
function getEditorCode() {
  if (editor) return editor.getValue();
  const ta = document.getElementById('code-textarea');
  return ta ? ta.value : '';
}

function resetCode() {
  const template = LANG_TEMPLATES[currentLang] || '// Write your code here\n';
  if (editor) editor.setValue(template);
  else {
    const ta = document.getElementById('code-textarea');
    if (ta) ta.value = template;
  }
  showToast('Editor reset', 'info');
}

function copyCode(btn, codeId) {
  const el = document.getElementById(codeId);
  const code = el ? el.textContent : getEditorCode();
  navigator.clipboard.writeText(code).then(() => {
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
    setTimeout(() => btn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy', 2000);
  });
}

function toggleEditorTheme(btn) {
  if (!editor) return;
  const isDark = editor.getOption('theme') === 'dracula';
  editor.setOption('theme', isDark ? 'default' : 'dracula');
  btn.innerHTML = isDark ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
}

/* ── Navigation ── */
function updateNavigation(p) {
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  if (prevBtn) {
    if (p.id > 1) prevBtn.href = 'problem-detail.html?id=' + (p.id - 1);
    else prevBtn.style.opacity = '.3';
  }
  if (nextBtn) {
    const max = typeof PROBLEMS !== 'undefined' ? PROBLEMS.length : 100;
    if (p.id < max) nextBtn.href = 'problem-detail.html?id=' + (p.id + 1);
    else nextBtn.style.opacity = '.3';
  }
}
