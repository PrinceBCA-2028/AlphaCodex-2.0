# AlphaCodex 2.0 🚀

> A complete, production-quality coding practice platform built with pure HTML, CSS, and JavaScript.

## 🌟 Features

- **1000+ Problems** — 100 fully-detailed problems included, UI shows 1000+ across 20+ languages
- **Code Editor** — CodeMirror 5 with syntax highlighting for 10+ languages
- **AI Assistant** — Smart keyword-based mock AI that explains algorithms, debug help, concept teaching
- **Leaderboard** — Global rankings with podium display, weekly/monthly/all-time tabs
- **Dashboard** — Progress rings, activity heatmap, language breakdown, stats
- **Admin Panel** — User management, problem CRUD, submissions, analytics charts
- **Auth System** — localStorage-based login/register with demo accounts
- **Mobile Responsive** — Works on 320px+ screens

## 🔑 Demo Accounts

| Email | Password | Role |
|-------|----------|------|
| demo@alphacodex.com | demo123 | Student |
| admin@alphacodex.com | admin123 | Admin |

## 📁 File Structure

```
AlphaCodex-2.0-1/
├── index.html              ← Landing page
├── login.html              ← Login
├── register.html           ← Registration
├── dashboard.html          ← Student Dashboard
├── problems.html           ← Problems list (filtered/paginated)
├── problem-detail.html     ← Problem solver with CodeMirror editor
├── admin.html              ← Admin panel (admin login only)
├── leaderboard.html        ← Global rankings
├── ai-assistant.html       ← AI coding assistant chat
├── css/
│   ├── style.css           ← Global design system
│   ├── dashboard.css       ← Dashboard layout & widgets
│   ├── problems.css        ← Problems page filters & table
│   └── admin.css           ← Admin panel styles
└── js/
    ├── app.js              ← Global utilities (toast, counters, etc.)
    ├── auth.js             ← Authentication (localStorage)
    ├── problems-data.js    ← 100+ problem objects dataset
    ├── problems.js         ← Problems filtering, pagination
    ├── dashboard.js        ← Dashboard rendering
    ├── editor.js           ← Code editor (CodeMirror integration)
    ├── admin.js            ← Admin panel logic
    └── ai.js               ← AI mock response engine
```

## 🎨 Design System

- **Background**: `#0a0e1a` deep navy
- **Primary**: `#6366f1` indigo
- **Accent**: `#22d3ee` cyan
- **Font UI**: Inter
- **Font Code**: JetBrains Mono

## 🚀 Getting Started

Simply open `index.html` in a browser — no build step needed.

## 🛠️ Tech Stack

- **Pure HTML5/CSS3/JavaScript** (ES6+, no frameworks)
- **CodeMirror 5** (CDN) for code editor
- **Font Awesome 6** (CDN) for icons
- **Google Fonts** (CDN) for Inter and JetBrains Mono
- **localStorage** for all data persistence

## 📝 Notes

- All data is stored in `localStorage` — clearing browser data resets the app
- The AI assistant uses keyword matching, not a real API
- Code execution is simulated (no real code runs in the browser)
- Admin panel requires admin@alphacodex.com / admin123 to access
