# AlphaCodex 2.0 🚀

> A static GitHub Pages coding practice interface built with HTML, CSS, and JavaScript.

**Live Demo:** [https://princebca-2028.github.io/AlphaCodex-2.0/](https://princebca-2028.github.io/AlphaCodex-2.0/)

## 🌟 Features

- **100 Problems** — 100 structured problem objects
- **Code Editor** — CodeMirror 5 syntax highlighting for 12 listed languages
- **AlphaAI** — Clearly labeled local keyword matching, not a live AI API
- **Leaderboard** — Only real backend user data will be shown; no demo users are seeded
- **Dashboard** — Local practice tracking for attempted/bookmarked problems
- **Admin Panel** — Disabled until secure backend authorization is configured
- **Authentication** — Supabase Auth integration with email verification, password reset, and owner-only profile RLS; configure a Supabase project before use
- **Mobile Responsive** — Works on 320px+ screens

## 📁 File Structure

```
AlphaCodex-2.0/
├── index.html              ← Landing page
├── login.html              ← Login
├── register.html           ← Registration
├── dashboard.html          ← Student Dashboard
├── problems.html           ← Problems list (filtered/paginated)
├── problem-detail.html     ← Problem solver with CodeMirror editor
├── admin.html              ← Admin panel (admin login only)
├── reset-password.html    ← Supabase password reset callback
├── leaderboard.html        ← Global rankings
├── ai-assistant.html       ← AI coding assistant chat
├── css/
│   ├── style.css           ← Global design system
│   ├── dashboard.css       ← Dashboard layout & widgets
│   ├── problems.css        ← Problems page filters & table
│   └── admin.css           ← Admin panel styles
└── js/
    ├── app.js              ← Global utilities (toast, counters, etc.)
    ├── auth.js             ← Supabase Auth client and session boundary
    ├── supabase-config.js  ← Public per-environment project settings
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

Serve the folder with a static HTTP server (no build step is needed). Supabase auth callbacks do not work from a `file://` URL.

## 🛠️ Tech Stack

- **Pure HTML5/CSS3/JavaScript** (ES6+, no frameworks)
- **CodeMirror 5** (CDN) for code editor
- **Font Awesome 6** (CDN) for icons
- **Google Fonts** (CDN) for Inter and JetBrains Mono
- **localStorage** for local-only practice state; Supabase Auth sessions and profiles use the configured Supabase project

## 📝 Notes

- GitHub Pages is static; Supabase Auth and its RLS-protected profile database are configured separately below
- The AI assistant uses keyword matching, not a real API
- Run and Submit do not execute code. Connect a sandboxed Judge0/backend service before enabling them
- Never put Supabase service-role keys, Firebase admin secrets, Judge0 secrets, or AI API keys in frontend files

## Supabase Authentication Setup

The login, registration, session, logout, and password-reset flows use the Supabase JavaScript client. Until the project URL and publishable key are configured, authentication intentionally reports that setup is incomplete. Do not put a Supabase `service_role` key in this frontend.

1. Create a Supabase project and copy its **Project URL** and **publishable key** (or legacy `anon` key) from Project Settings → API.
2. Set the development values in `js/supabase-config.js`. Set the production values to the same or a separate Supabase project. The file is public; only publishable/anon keys belong there. On GitHub Pages, configuration is static and must be included in the deployed site; GitHub Actions environment variables are not available to browser JavaScript at runtime.
3. Run [`database/supabase-profiles.sql`](./database/supabase-profiles.sql) in the Supabase SQL Editor. It creates the profile table, signup/email-sync triggers, unique usernames, owner-only RLS policies, and backfills existing users when their auth metadata contains a usable full name. Check the final `auth_users_still_missing_profiles` count; users without usable full-name metadata need that metadata corrected before they can be backfilled. Do not use the legacy [`database/schema.sql`](./database/schema.sql) for Supabase; it targets a different database design.
4. In Supabase Authentication → URL Configuration, set the Site URL to `https://princebca-2028.github.io/AlphaCodex-2.0/`. Add these allowed redirect URLs:
   - `https://princebca-2028.github.io/AlphaCodex-2.0/login.html`
   - `https://princebca-2028.github.io/AlphaCodex-2.0/reset-password.html`
   - Exact local development callback URLs for the local server and port you use, if needed.
5. Enable email confirmations under Authentication → Providers → Email. Registration redirects to `login.html` after confirmation; password reset redirects to `reset-password.html`.
6. Publish the configured files to GitHub Pages. Do not set local URLs in the production config. Authentication and profile access are verified through Supabase; client-side local storage is not treated as an authenticated session.

The SQL creates `profiles` rows from Supabase Auth user metadata. Users can read their own profile and update only `full_name`, `username`, and `avatar_url`; profile creation is handled by a security-definer database trigger, so the browser does not need a profile INSERT policy. Email changes sync through a separate trigger. Supabase Auth manages passwords; AlphaCodex never stores them in the profile table. Administrator access is not granted by signup and must be assigned through trusted Supabase server-side `app_metadata`; the static admin page alone is not an authorization boundary.

### Authentication

The app loads the Supabase JS v2 client from jsDelivr when the public project configuration is present. If either configuration value is blank, auth flows remain unavailable and display a setup message rather than returning fake success.

### Code Execution

Do not execute arbitrary code in the browser. Deploy a server-side Judge0 or Piston proxy that validates authentication, rate limits requests, applies resource limits, and never exposes provider credentials.

Example frontend configuration:

```js
window.ALPHACODEX_CONFIG = {
  executionApiUrl: 'https://your-secure-backend.example/api/execute',
  aiApiUrl: 'https://your-secure-backend.example/api/ai',
};
```

Store real secrets only in server environment variables.
