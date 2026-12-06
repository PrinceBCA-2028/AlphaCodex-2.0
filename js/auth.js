/* ============================================================
   AlphaCodex 2.0 — Authentication (auth.js)
   ============================================================ */

'use strict';

const AUTH_KEYS = {
  USERS:        'alphacodex_users',
  CURRENT_USER: 'alphacodex_current_user',
  SUBMISSIONS:  'alphacodex_submissions',
  PROGRESS:     'alphacodex_progress',
};

const DEMO_USERS = [
  {
    id: 1,
    name: 'Demo Student',
    username: 'demo',
    email: 'demo@alphacodex.com',
    password: 'demo123',
    role: 'student',
    points: 1250,
    solved: 47,
    streak: 7,
    joined: '2024-01-15',
    level: 'Intermediate',
    language: 'JavaScript',
    avatar: null,
    solvedProblems: [1,2,3,4,5,6,7,8,9,10,12,15,18,20,22,25,28,30,32,35,38,40,42,45,48,50,52,55,58,60,62,65,68,70,72,75,78,80,82,85,88,90,92,95,98,100,102,105],
  },
  {
    id: 2,
    name: 'Admin User',
    username: 'admin',
    email: 'admin@alphacodex.com',
    password: 'admin123',
    role: 'admin',
    points: 9999,
    solved: 500,
    streak: 100,
    joined: '2023-01-01',
    level: 'Advanced',
    language: 'Python',
    avatar: null,
    solvedProblems: [],
  },
  {
    id: 3,
    name: 'Alice Chen',
    username: 'alicechen',
    email: 'alice@example.com',
    password: 'alice123',
    role: 'student',
    points: 3420,
    solved: 128,
    streak: 23,
    joined: '2023-11-10',
    level: 'Advanced',
    language: 'Python',
    avatar: null,
    solvedProblems: [],
  },
  {
    id: 4,
    name: 'Bob Martinez',
    username: 'bobm',
    email: 'bob@example.com',
    password: 'bob123',
    role: 'student',
    points: 2850,
    solved: 95,
    streak: 14,
    joined: '2023-12-05',
    level: 'Intermediate',
    language: 'Java',
    avatar: null,
    solvedProblems: [],
  },
  {
    id: 5,
    name: 'Priya Sharma',
    username: 'priyasharma',
    email: 'priya@example.com',
    password: 'priya123',
    role: 'student',
    points: 4100,
    solved: 182,
    streak: 45,
    joined: '2023-09-20',
    level: 'Advanced',
    language: 'C++',
    avatar: null,
    solvedProblems: [],
  },
  {
    id: 6,
    name: 'Jake Williams',
    username: 'jakew',
    email: 'jake@example.com',
    password: 'jake123',
    role: 'student',
    points: 1750,
    solved: 62,
    streak: 9,
    joined: '2024-02-01',
    level: 'Beginner',
    language: 'JavaScript',
    avatar: null,
    solvedProblems: [],
  },
  {
    id: 7,
    name: 'Sara Kim',
    username: 'sarakim',
    email: 'sara@example.com',
    password: 'sara123',
    role: 'student',
    points: 5200,
    solved: 240,
    streak: 67,
    joined: '2023-07-15',
    level: 'Advanced',
    language: 'Go',
    avatar: null,
    solvedProblems: [],
  },
  {
    id: 8,
    name: 'Liam Patel',
    username: 'liampatel',
    email: 'liam@example.com',
    password: 'liam123',
    role: 'student',
    points: 980,
    solved: 31,
    streak: 5,
    joined: '2024-03-10',
    level: 'Beginner',
    language: 'Python',
    avatar: null,
    solvedProblems: [],
  },
];

/* ── Seed demo data if first run ── */
function seedUsers() {
  const existing = Storage.get(AUTH_KEYS.USERS);
  if (!existing || !existing.length) {
    Storage.set(AUTH_KEYS.USERS, DEMO_USERS);
  }
}

/* ── Get all users ── */
function getAllUsers() {
  return Storage.get(AUTH_KEYS.USERS) || DEMO_USERS;
}

/* ── Current user ── */
function getCurrentUser() {
  return Storage.get(AUTH_KEYS.CURRENT_USER);
}

function isLoggedIn() {
  return getCurrentUser() !== null;
}

function isAdmin() {
  const u = getCurrentUser();
  return u && u.role === 'admin';
}

/* ── Login ── */
function login(email, password) {
  seedUsers();
  const users = getAllUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) return { success: false, message: 'Invalid email or password.' };

  const sessionUser = { ...user };
  delete sessionUser.password;
  Storage.set(AUTH_KEYS.CURRENT_USER, sessionUser);
  return { success: true, user: sessionUser };
}

/* ── Register ── */
function register(userData) {
  seedUsers();
  const users = getAllUsers();

  if (users.find(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
    return { success: false, message: 'An account with this email already exists.' };
  }
  if (users.find(u => u.username.toLowerCase() === userData.username.toLowerCase())) {
    return { success: false, message: 'This username is already taken.' };
  }

  const newUser = {
    id: Date.now(),
    name: userData.name,
    username: userData.username,
    email: userData.email,
    password: userData.password,
    role: 'student',
    points: 0,
    solved: 0,
    streak: 0,
    joined: new Date().toISOString().split('T')[0],
    level: userData.level || 'Beginner',
    language: userData.language || 'JavaScript',
    avatar: null,
    solvedProblems: [],
  };

  users.push(newUser);
  Storage.set(AUTH_KEYS.USERS, users);

  const sessionUser = { ...newUser };
  delete sessionUser.password;
  Storage.set(AUTH_KEYS.CURRENT_USER, sessionUser);

  return { success: true, user: sessionUser };
}

/* ── Logout ── */
function logout() {
  Storage.remove(AUTH_KEYS.CURRENT_USER);
  window.location.href = 'index.html';
}

/* ── Update progress ── */
function updateProgress(problemId) {
  const user = getCurrentUser();
  if (!user) return;

  const users = getAllUsers();
  const idx = users.findIndex(u => u.id === user.id);
  if (idx === -1) return;

  const solved = users[idx].solvedProblems || [];
  if (!solved.includes(problemId)) {
    solved.push(problemId);
    users[idx].solvedProblems = solved;
    users[idx].solved = solved.length;
    users[idx].points = (users[idx].points || 0) + 10;
    Storage.set(AUTH_KEYS.USERS, users);

    // Update session
    const updatedSession = { ...users[idx] };
    delete updatedSession.password;
    Storage.set(AUTH_KEYS.CURRENT_USER, updatedSession);

    // Record submission
    recordSubmission(user.id, problemId, 'Accepted');
  }
}

/* ── Record submission ── */
function recordSubmission(userId, problemId, status) {
  const submission = {
    id: genId(),
    userId,
    problemId,
    status,
    timestamp: new Date().toISOString(),
    language: getCurrentUser()?.language || 'JavaScript',
    runtime: Math.floor(Math.random() * 80) + 20 + ' ms',
    memory: (Math.random() * 20 + 30).toFixed(1) + ' MB',
  };
  Storage.append(AUTH_KEYS.SUBMISSIONS, submission);
  return submission;
}

/* ── Get user's solved problems ── */
function getSolvedProblems(userId) {
  const users = getAllUsers();
  const user = users.find(u => u.id === userId);
  return user ? (user.solvedProblems || []) : [];
}

/* ── Route guard: require login ── */
function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

/* ── Route guard: require admin ── */
function requireAdmin() {
  if (!isLoggedIn()) { window.location.href = 'login.html'; return false; }
  if (!isAdmin()) { window.location.href = 'dashboard.html'; return false; }
  return true;
}

/* ── Redirect if already logged in ── */
function redirectIfLoggedIn() {
  if (isLoggedIn()) {
    window.location.href = isAdmin() ? 'admin.html' : 'dashboard.html';
  }
}

/* ── Update nav for auth state ── */
function updateNavAuth() {
  const user = getCurrentUser();
  const loginBtn = document.getElementById('nav-login-btn');
  const registerBtn = document.getElementById('nav-register-btn');
  const userMenu = document.getElementById('nav-user-menu');
  const userNameEl = document.getElementById('nav-username');

  if (user) {
    if (loginBtn) loginBtn.style.display = 'none';
    if (registerBtn) registerBtn.style.display = 'none';
    if (userMenu) {
      userMenu.style.display = 'flex';
      if (userNameEl) userNameEl.textContent = user.username;
    }
  } else {
    if (userMenu) userMenu.style.display = 'none';
  }
}

// Auto-seed and update nav on load
document.addEventListener('DOMContentLoaded', () => {
  seedUsers();
  updateNavAuth();
});
