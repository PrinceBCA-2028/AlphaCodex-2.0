/* ============================================================
   AlphaCodex 2.0 — Database Layer (IndexedDB + Schema)
   ============================================================
   Full client-side database using IndexedDB for persistent
   structured storage. Mirrors a relational schema with:
   - users, problems, submissions, progress, sessions, badges,
     discussions, ai_history, settings tables
   Falls back to localStorage when IndexedDB is unavailable.
   ============================================================ */

'use strict';

/* ═══════════════════════════════════════════════════════════
   SCHEMA DEFINITION (mirrors SQL schema in db-schema.sql)
   ═══════════════════════════════════════════════════════════ */
const DB_NAME    = 'AlphaCodexDB';
const DB_VERSION = 1;

const STORES = {
  USERS:       'users',
  PROBLEMS:    'problems',
  SUBMISSIONS: 'submissions',
  PROGRESS:    'progress',
  SESSIONS:    'sessions',
  BADGES:      'badges',
  USER_BADGES: 'user_badges',
  DISCUSSIONS: 'discussions',
  AI_HISTORY:  'ai_history',
  SETTINGS:    'settings',
  NOTIFICATIONS: 'notifications',
};

/* ─── IndexedDB Schema ─── */
const SCHEMA = {
  [STORES.USERS]: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'email',    keyPath: 'email',    unique: true  },
      { name: 'username', keyPath: 'username', unique: true  },
      { name: 'role',     keyPath: 'role',     unique: false },
    ]
  },
  [STORES.PROBLEMS]: {
    keyPath: 'id',
    autoIncrement: false,
    indexes: [
      { name: 'difficulty', keyPath: 'difficulty', unique: false },
      { name: 'topic',      keyPath: 'topic',       unique: false },
      { name: 'title',      keyPath: 'title',       unique: false },
    ]
  },
  [STORES.SUBMISSIONS]: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'userId',    keyPath: 'userId',    unique: false },
      { name: 'problemId', keyPath: 'problemId', unique: false },
      { name: 'status',    keyPath: 'status',    unique: false },
      { name: 'createdAt', keyPath: 'createdAt', unique: false },
    ]
  },
  [STORES.PROGRESS]: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'userId',    keyPath: 'userId',    unique: false },
      { name: 'problemId', keyPath: 'problemId', unique: false },
      { name: 'userProblem', keyPath: ['userId','problemId'], unique: true },
    ]
  },
  [STORES.SESSIONS]: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'userId',    keyPath: 'userId',    unique: false },
      { name: 'token',     keyPath: 'token',     unique: true  },
      { name: 'expiresAt', keyPath: 'expiresAt', unique: false },
    ]
  },
  [STORES.BADGES]: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [{ name: 'slug', keyPath: 'slug', unique: true }]
  },
  [STORES.USER_BADGES]: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'userId',  keyPath: 'userId',  unique: false },
      { name: 'badgeId', keyPath: 'badgeId', unique: false },
    ]
  },
  [STORES.DISCUSSIONS]: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'problemId', keyPath: 'problemId', unique: false },
      { name: 'userId',    keyPath: 'userId',    unique: false },
      { name: 'createdAt', keyPath: 'createdAt', unique: false },
    ]
  },
  [STORES.AI_HISTORY]: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'userId',    keyPath: 'userId',    unique: false },
      { name: 'createdAt', keyPath: 'createdAt', unique: false },
    ]
  },
  [STORES.SETTINGS]: {
    keyPath: 'userId',
    autoIncrement: false,
    indexes: []
  },
  [STORES.NOTIFICATIONS]: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'userId', keyPath: 'userId', unique: false },
      { name: 'read',   keyPath: 'read',   unique: false },
    ]
  },
};

/* ═══════════════════════════════════════════════════════════
   DATABASE CLASS
   ═══════════════════════════════════════════════════════════ */
class AlphaCodexDB {
  constructor() {
    this.db = null;
    this.ready = false;
    this._initPromise = null;
  }

  /* ─── Open / Upgrade DB ─── */
  open() {
    if (this._initPromise) return this._initPromise;

    this._initPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        console.warn('[AlphaDB] IndexedDB not supported — falling back to localStorage');
        this.ready = false;
        resolve(false);
        return;
      }

      const req = indexedDB.open(DB_NAME, DB_VERSION);

      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        Object.entries(SCHEMA).forEach(([storeName, config]) => {
          if (db.objectStoreNames.contains(storeName)) return;

          const store = db.createObjectStore(storeName, {
            keyPath: config.keyPath,
            autoIncrement: config.autoIncrement,
          });

          config.indexes.forEach(idx => {
            store.createIndex(idx.name, idx.keyPath, { unique: idx.unique });
          });
        });
      };

      req.onsuccess = (e) => {
        this.db = e.target.result;
        this.ready = true;
        console.log('[AlphaDB] Database opened successfully (v' + DB_VERSION + ')');
        resolve(true);
      };

      req.onerror = (e) => {
        console.error('[AlphaDB] Failed to open database:', e.target.error);
        this.ready = false;
        resolve(false);
      };

      req.onblocked = () => {
        console.warn('[AlphaDB] Database upgrade blocked — please close other tabs');
      };
    });

    return this._initPromise;
  }

  /* ─── Generic transaction ─── */
  _tx(storeName, mode = 'readonly') {
    if (!this.db) throw new Error('DB not initialized');
    return this.db.transaction(storeName, mode).objectStore(storeName);
  }

  /* ─── Promise wrapper ─── */
  _p(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror  = () => reject(request.error);
    });
  }

  /* ─── CRUD operations ─── */

  async add(storeName, record) {
    if (!this.ready) return this._lsFallback('add', storeName, record);
    const store = this._tx(storeName, 'readwrite');
    return this._p(store.add({ ...record, createdAt: record.createdAt || new Date().toISOString() }));
  }

  async put(storeName, record) {
    if (!this.ready) return this._lsFallback('put', storeName, record);
    const store = this._tx(storeName, 'readwrite');
    return this._p(store.put({ ...record, updatedAt: new Date().toISOString() }));
  }

  async get(storeName, key) {
    if (!this.ready) return this._lsFallback('get', storeName, null, key);
    const store = this._tx(storeName);
    return this._p(store.get(key));
  }

  async delete(storeName, key) {
    if (!this.ready) return this._lsFallback('delete', storeName, null, key);
    const store = this._tx(storeName, 'readwrite');
    return this._p(store.delete(key));
  }

  async getAll(storeName) {
    if (!this.ready) return this._lsFallback('getAll', storeName);
    const store = this._tx(storeName);
    return this._p(store.getAll());
  }

  async count(storeName) {
    if (!this.ready) return 0;
    const store = this._tx(storeName);
    return this._p(store.count());
  }

  async clear(storeName) {
    if (!this.ready) return;
    const store = this._tx(storeName, 'readwrite');
    return this._p(store.clear());
  }

  /* ─── Index queries ─── */
  async getByIndex(storeName, indexName, value) {
    if (!this.ready) return this._lsFallbackIndex(storeName, indexName, value);
    const store = this._tx(storeName);
    const index = store.index(indexName);
    return this._p(index.getAll(value));
  }

  async getOneByIndex(storeName, indexName, value) {
    if (!this.ready) return null;
    const store = this._tx(storeName);
    const index = store.index(indexName);
    return this._p(index.get(value));
  }

  /* ─── Batch insert ─── */
  async bulkAdd(storeName, records) {
    if (!this.ready) {
      records.forEach(r => this._lsFallback('add', storeName, r));
      return;
    }
    const tx = this.db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    return new Promise((resolve, reject) => {
      let done = 0;
      records.forEach(record => {
        const req = store.put({ ...record, createdAt: record.createdAt || new Date().toISOString() });
        req.onsuccess = () => { done++; if (done === records.length) resolve(done); };
        req.onerror   = () => reject(req.error);
      });
      if (records.length === 0) resolve(0);
    });
  }

  /* ─── Filter / search ─── */
  async filter(storeName, predicate) {
    const all = await this.getAll(storeName);
    return all.filter(predicate);
  }

  async paginate(storeName, page = 1, limit = 25, predicate = null) {
    let all = await this.getAll(storeName);
    if (predicate) all = all.filter(predicate);
    const total = all.length;
    const totalPages = Math.ceil(total / limit);
    const data = all.slice((page - 1) * limit, page * limit);
    return { data, total, page, limit, totalPages };
  }

  /* ─── LocalStorage fallback ─── */
  _lsFallback(op, storeName, record, key) {
    const lsKey = `alphadb_${storeName}`;
    const getStore = () => {
      try { return JSON.parse(localStorage.getItem(lsKey)) || []; }
      catch { return []; }
    };
    const saveStore = (data) => localStorage.setItem(lsKey, JSON.stringify(data));

    if (op === 'add' || op === 'put') {
      const store = getStore();
      const existing = key ? store.findIndex(r => r.id === (record ? record.id : key)) : -1;
      if (op === 'put' && existing >= 0) store[existing] = record;
      else store.push(record);
      saveStore(store);
      return Promise.resolve(record.id);
    }
    if (op === 'get') {
      const store = getStore();
      return Promise.resolve(store.find(r => r.id === key) || null);
    }
    if (op === 'getAll') {
      return Promise.resolve(getStore());
    }
    if (op === 'delete') {
      const store = getStore().filter(r => r.id !== key);
      saveStore(store);
      return Promise.resolve();
    }
    return Promise.resolve(null);
  }

  _lsFallbackIndex(storeName, indexName, value) {
    const lsKey = `alphadb_${storeName}`;
    try {
      const store = JSON.parse(localStorage.getItem(lsKey)) || [];
      return Promise.resolve(store.filter(r => r[indexName] === value));
    } catch { return Promise.resolve([]); }
  }

  /* ─── Database stats ─── */
  async getStats() {
    const stats = {};
    for (const storeName of Object.values(STORES)) {
      try { stats[storeName] = await this.count(storeName); }
      catch { stats[storeName] = 0; }
    }
    return stats;
  }

  /* ─── Export entire DB as JSON ─── */
  async exportJSON() {
    const data = {};
    for (const storeName of Object.values(STORES)) {
      try { data[storeName] = await this.getAll(storeName); }
      catch { data[storeName] = []; }
    }
    return JSON.stringify(data, null, 2);
  }

  /* ─── Import from JSON ─── */
  async importJSON(jsonString) {
    const data = JSON.parse(jsonString);
    for (const [storeName, records] of Object.entries(data)) {
      if (Array.isArray(records) && Object.values(STORES).includes(storeName)) {
        await this.bulkAdd(storeName, records);
      }
    }
    return true;
  }
}

/* ═══════════════════════════════════════════════════════════
   REPOSITORY CLASSES (Data Access Layer)
   ═══════════════════════════════════════════════════════════ */

class UserRepository {
  constructor(db) { this.db = db; }

  async create(userData) {
    const user = {
      name: userData.name,
      username: userData.username,
      email: userData.email.toLowerCase(),
      password: userData.password,
      role: userData.role || 'student',
      points: 0,
      solved: 0,
      streak: 0,
      longestStreak: 0,
      joined: new Date().toISOString().split('T')[0],
      lastActive: new Date().toISOString(),
      level: userData.level || 'Beginner',
      preferredLanguage: userData.language || 'JavaScript',
      avatar: null,
      bio: '',
      github: '',
      linkedin: '',
      website: '',
      country: '',
      solvedProblems: [],
      totalSubmissions: 0,
      acceptedSubmissions: 0,
      status: 'active',
      emailVerified: false,
      theme: 'dark',
      editorTheme: 'monokai',
      fontSize: 14,
    };
    const id = await this.db.add(STORES.USERS, user);
    return { ...user, id };
  }

  async findByEmail(email) {
    return this.db.getOneByIndex(STORES.USERS, 'email', email.toLowerCase());
  }

  async findByUsername(username) {
    return this.db.getOneByIndex(STORES.USERS, 'username', username);
  }

  async findById(id) {
    return this.db.get(STORES.USERS, id);
  }

  async update(user) {
    return this.db.put(STORES.USERS, user);
  }

  async getAll() {
    return this.db.getAll(STORES.USERS);
  }

  async getLeaderboard(limit = 50) {
    const users = await this.getAll();
    return users
      .filter(u => u.role === 'student' && u.status === 'active')
      .sort((a, b) => b.points - a.points)
      .slice(0, limit);
  }

  async updateStreak(userId) {
    const user = await this.findById(userId);
    if (!user) return;
    const today = new Date().toISOString().split('T')[0];
    const lastActive = (user.lastActive || '').split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    if (lastActive === today) return;
    if (lastActive === yesterday) {
      user.streak = (user.streak || 0) + 1;
    } else {
      user.streak = 1;
    }
    user.longestStreak = Math.max(user.longestStreak || 0, user.streak);
    user.lastActive = new Date().toISOString();
    await this.update(user);
    return user;
  }

  async count() {
    return this.db.count(STORES.USERS);
  }
}

class SubmissionRepository {
  constructor(db) { this.db = db; }

  async create(data) {
    const submission = {
      userId:    data.userId,
      problemId: data.problemId,
      language:  data.language,
      code:      data.code || '',
      status:    data.status,  // Accepted | Wrong Answer | TLE | Runtime Error | Compile Error
      runtime:   data.runtime  || Math.floor(Math.random() * 80 + 20) + ' ms',
      memory:    data.memory   || (Math.random() * 20 + 30).toFixed(1) + ' MB',
      testsPassed:  data.testsPassed  || 0,
      testsTotal:   data.testsTotal   || 0,
      score:        data.score        || 0,
      createdAt: new Date().toISOString(),
    };
    const id = await this.db.add(STORES.SUBMISSIONS, submission);
    return { ...submission, id };
  }

  async getByUser(userId) {
    return this.db.getByIndex(STORES.SUBMISSIONS, 'userId', userId);
  }

  async getByProblem(problemId) {
    return this.db.getByIndex(STORES.SUBMISSIONS, 'problemId', problemId);
  }

  async getRecent(limit = 50) {
    const all = await this.db.getAll(STORES.SUBMISSIONS);
    return all
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, limit);
  }

  async getStats() {
    const all = await this.db.getAll(STORES.SUBMISSIONS);
    const total      = all.length;
    const accepted   = all.filter(s => s.status === 'Accepted').length;
    const rate       = total ? Math.round((accepted / total) * 100) : 0;
    return { total, accepted, rate };
  }
}

class ProgressRepository {
  constructor(db) { this.db = db; }

  async markSolved(userId, problemId, language) {
    const existing = await this.db.filter(STORES.PROGRESS,
      r => r.userId === userId && r.problemId === problemId);

    if (existing.length > 0) {
      const rec = existing[0];
      rec.solveCount  = (rec.solveCount || 1) + 1;
      rec.lastSolvedAt = new Date().toISOString();
      rec.languages   = [...new Set([...(rec.languages || []), language])];
      await this.db.put(STORES.PROGRESS, rec);
      return { ...rec, isNew: false };
    }

    const record = {
      userId,
      problemId,
      language,
      languages: [language],
      solveCount: 1,
      firstSolvedAt: new Date().toISOString(),
      lastSolvedAt:  new Date().toISOString(),
      starred: false,
      notes: '',
    };
    const id = await this.db.add(STORES.PROGRESS, record);
    return { ...record, id, isNew: true };
  }

  async getSolvedByUser(userId) {
    return this.db.getByIndex(STORES.PROGRESS, 'userId', userId);
  }

  async isSolved(userId, problemId) {
    const recs = await this.db.filter(STORES.PROGRESS,
      r => r.userId === userId && r.problemId === problemId);
    return recs.length > 0;
  }
}

class BadgeRepository {
  constructor(db) { this.db = db; }

  async seedBadges() {
    const existing = await this.db.getAll(STORES.BADGES);
    if (existing.length > 0) return;

    const badges = [
      { id: 1, slug: 'first-solve',     name: 'First Blood',      icon: '🩸', description: 'Solved your first problem', color: '#ef4444', points: 10 },
      { id: 2, slug: 'streak-7',        name: 'Week Warrior',     icon: '🔥', description: '7-day streak',              color: '#f59e0b', points: 50 },
      { id: 3, slug: 'streak-30',       name: 'Month Master',     icon: '🌟', description: '30-day streak',             color: '#f59e0b', points: 200 },
      { id: 4, slug: 'streak-100',      name: 'Century Coder',    icon: '💯', description: '100-day streak',            color: '#6366f1', points: 1000 },
      { id: 5, slug: 'solve-10',        name: 'Getting Started',  icon: '🚀', description: 'Solved 10 problems',        color: '#10b981', points: 20 },
      { id: 6, slug: 'solve-50',        name: 'Problem Solver',   icon: '⚡', description: 'Solved 50 problems',        color: '#22d3ee', points: 100 },
      { id: 7, slug: 'solve-100',       name: 'Centurion',        icon: '🏆', description: 'Solved 100 problems',       color: '#f59e0b', points: 500 },
      { id: 8, slug: 'solve-500',       name: 'Legend',           icon: '👑', description: 'Solved 500 problems',       color: '#6366f1', points: 2000 },
      { id: 9, slug: 'hard-5',          name: 'Hard Mode',        icon: '💀', description: 'Solved 5 hard problems',    color: '#ef4444', points: 150 },
      { id:10, slug: 'multilingual',    name: 'Polyglot',         icon: '🌐', description: 'Used 5+ languages',         color: '#8b5cf6', points: 200 },
      { id:11, slug: 'dsa-master',      name: 'DSA Master',       icon: '🧮', description: 'Solved 20 DSA problems',    color: '#22d3ee', points: 300 },
      { id:12, slug: 'top-10',          name: 'Top 10',           icon: '🥇', description: 'Reached top 10 leaderboard', color: '#f59e0b', points: 500 },
    ];
    await this.db.bulkAdd(STORES.BADGES, badges);
  }

  async awardBadge(userId, badgeSlug) {
    const badge = await this.db.getOneByIndex(STORES.BADGES, 'slug', badgeSlug);
    if (!badge) return null;

    const existing = await this.db.filter(STORES.USER_BADGES,
      r => r.userId === userId && r.badgeId === badge.id);
    if (existing.length > 0) return null;

    const award = { userId, badgeId: badge.id, awardedAt: new Date().toISOString() };
    await this.db.add(STORES.USER_BADGES, award);
    return badge;
  }

  async getUserBadges(userId) {
    const userBadges = await this.db.getByIndex(STORES.USER_BADGES, 'userId', userId);
    const badges = await this.db.getAll(STORES.BADGES);
    return userBadges.map(ub => ({
      ...ub,
      badge: badges.find(b => b.id === ub.badgeId),
    })).filter(ub => ub.badge);
  }
}

class DiscussionRepository {
  constructor(db) { this.db = db; }

  async addComment(data) {
    const comment = {
      problemId: data.problemId,
      userId:    data.userId,
      username:  data.username,
      text:      data.text,
      likes:     0,
      replies:   [],
      createdAt: new Date().toISOString(),
    };
    const id = await this.db.add(STORES.DISCUSSIONS, comment);
    return { ...comment, id };
  }

  async getByProblem(problemId) {
    const comments = await this.db.getByIndex(STORES.DISCUSSIONS, 'problemId', problemId);
    return comments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
}

class AIHistoryRepository {
  constructor(db) { this.db = db; }

  async save(userId, role, message) {
    return this.db.add(STORES.AI_HISTORY, {
      userId,
      role,
      message,
      createdAt: new Date().toISOString(),
    });
  }

  async getByUser(userId, limit = 100) {
    const all = await this.db.getByIndex(STORES.AI_HISTORY, 'userId', userId);
    return all
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      .slice(-limit);
  }

  async clearByUser(userId) {
    const all = await this.db.getByIndex(STORES.AI_HISTORY, 'userId', userId);
    for (const rec of all) await this.db.delete(STORES.AI_HISTORY, rec.id);
  }
}

class SettingsRepository {
  constructor(db) { this.db = db; }

  async get(userId) {
    const settings = await this.db.get(STORES.SETTINGS, userId);
    return settings || this._defaults(userId);
  }

  async save(userId, partial) {
    const current = await this.get(userId);
    const updated = { ...current, ...partial, userId };
    await this.db.put(STORES.SETTINGS, updated);
    return updated;
  }

  _defaults(userId) {
    return {
      userId,
      theme:         'dark',
      editorTheme:   'monokai',
      fontSize:      14,
      tabSize:       2,
      autoComplete:  true,
      autoSave:      true,
      notifications: true,
      language:      'JavaScript',
      emailDigest:   'weekly',
      showStreak:    true,
      compactMode:   false,
    };
  }
}

class NotificationRepository {
  constructor(db) { this.db = db; }

  async create(userId, type, message, link = null) {
    return this.db.add(STORES.NOTIFICATIONS, {
      userId, type, message, link,
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  async getUnread(userId) {
    const all = await this.db.getByIndex(STORES.NOTIFICATIONS, 'userId', userId);
    return all.filter(n => !n.read).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  async markRead(id) {
    const n = await this.db.get(STORES.NOTIFICATIONS, id);
    if (n) { n.read = true; await this.db.put(STORES.NOTIFICATIONS, n); }
  }

  async markAllRead(userId) {
    const unread = await this.getUnread(userId);
    for (const n of unread) await this.markRead(n.id);
  }
}

/* ═══════════════════════════════════════════════════════════
   MAIN DATABASE FACADE
   ═══════════════════════════════════════════════════════════ */
class AlphaCodexDatabase {
  constructor() {
    this._db = new AlphaCodexDB();
    this.users         = new UserRepository(this._db);
    this.submissions   = new SubmissionRepository(this._db);
    this.progress      = new ProgressRepository(this._db);
    this.badges        = new BadgeRepository(this._db);
    this.discussions   = new DiscussionRepository(this._db);
    this.aiHistory     = new AIHistoryRepository(this._db);
    this.settings      = new SettingsRepository(this._db);
    this.notifications = new NotificationRepository(this._db);
    this.initialized   = false;
  }

  async init() {
    await this._db.open();
    await this._seedInitialData();
    await this.badges.seedBadges();
    this.initialized = true;
    console.log('[AlphaDB] ✅ Database initialized');
    window.dispatchEvent(new CustomEvent('alphadb:ready'));
    return this;
  }

  /* ─── Seed demo data on first launch ─── */
  async _seedInitialData() {
    const count = await this._db.count(STORES.USERS);
    if (count > 0) return;

    console.log('[AlphaDB] Seeding initial data...');

    const seedUsers = [
      {
        id: 1, name: 'Demo Student',  username: 'demo',       email: 'demo@alphacodex.com',
        password: 'demo123', role: 'student', points: 1250, solved: 47, streak: 7,
        longestStreak: 15, joined: '2024-01-15', lastActive: new Date().toISOString(),
        level: 'Intermediate', preferredLanguage: 'JavaScript', avatar: null, bio: '',
        solvedProblems: [1,2,3,4,5,6,7,8,9,10,12,15,18,20,22,25,28,30],
        totalSubmissions: 68, acceptedSubmissions: 47, status: 'active',
        emailVerified: true, theme: 'dark', editorTheme: 'monokai', fontSize: 14,
      },
      {
        id: 2, name: 'Admin User',    username: 'admin',      email: 'admin@alphacodex.com',
        password: 'admin123', role: 'admin', points: 9999, solved: 500, streak: 100,
        longestStreak: 365, joined: '2023-01-01', lastActive: new Date().toISOString(),
        level: 'Advanced', preferredLanguage: 'Python', avatar: null, bio: 'Platform administrator',
        solvedProblems: [], totalSubmissions: 1500, acceptedSubmissions: 500, status: 'active',
        emailVerified: true, theme: 'dark', editorTheme: 'dracula', fontSize: 14,
      },
      {
        id: 3, name: 'Alice Chen',    username: 'alicechen',  email: 'alice@example.com',
        password: 'alice123', role: 'student', points: 3420, solved: 128, streak: 23,
        longestStreak: 50, joined: '2023-11-10', lastActive: new Date().toISOString(),
        level: 'Advanced', preferredLanguage: 'Python', avatar: null, bio: 'SWE @ Google',
        solvedProblems: [], totalSubmissions: 180, acceptedSubmissions: 128, status: 'active',
        emailVerified: true, theme: 'dark', editorTheme: 'monokai', fontSize: 14,
      },
      {
        id: 4, name: 'Bob Martinez',  username: 'bobm',       email: 'bob@example.com',
        password: 'bob123', role: 'student', points: 2850, solved: 95, streak: 14,
        longestStreak: 30, joined: '2023-12-05', lastActive: new Date().toISOString(),
        level: 'Intermediate', preferredLanguage: 'Java', avatar: null, bio: '',
        solvedProblems: [], totalSubmissions: 130, acceptedSubmissions: 95, status: 'active',
        emailVerified: true, theme: 'dark', editorTheme: 'monokai', fontSize: 14,
      },
      {
        id: 5, name: 'Priya Sharma',  username: 'priyasharma', email: 'priya@example.com',
        password: 'priya123', role: 'student', points: 4100, solved: 182, streak: 45,
        longestStreak: 90, joined: '2023-09-20', lastActive: new Date().toISOString(),
        level: 'Advanced', preferredLanguage: 'C++', avatar: null, bio: 'Competitive programmer',
        solvedProblems: [], totalSubmissions: 250, acceptedSubmissions: 182, status: 'active',
        emailVerified: true, theme: 'dark', editorTheme: 'dracula', fontSize: 13,
      },
      {
        id: 6, name: 'Jake Williams', username: 'jakew',      email: 'jake@example.com',
        password: 'jake123', role: 'student', points: 1750, solved: 62, streak: 9,
        longestStreak: 20, joined: '2024-02-01', lastActive: new Date().toISOString(),
        level: 'Beginner', preferredLanguage: 'JavaScript', avatar: null, bio: 'CS Student @ MIT',
        solvedProblems: [], totalSubmissions: 90, acceptedSubmissions: 62, status: 'active',
        emailVerified: true, theme: 'dark', editorTheme: 'monokai', fontSize: 14,
      },
      {
        id: 7, name: 'Sara Kim',      username: 'sarakim',    email: 'sara@example.com',
        password: 'sara123', role: 'student', points: 5200, solved: 240, streak: 67,
        longestStreak: 120, joined: '2023-07-15', lastActive: new Date().toISOString(),
        level: 'Advanced', preferredLanguage: 'Go', avatar: null, bio: 'Backend engineer',
        solvedProblems: [], totalSubmissions: 320, acceptedSubmissions: 240, status: 'active',
        emailVerified: true, theme: 'dark', editorTheme: 'monokai', fontSize: 14,
      },
      {
        id: 8, name: 'Liam Patel',    username: 'liampatel',  email: 'liam@example.com',
        password: 'liam123', role: 'student', points: 980, solved: 31, streak: 5,
        longestStreak: 10, joined: '2024-03-10', lastActive: new Date().toISOString(),
        level: 'Beginner', preferredLanguage: 'Python', avatar: null, bio: '',
        solvedProblems: [], totalSubmissions: 45, acceptedSubmissions: 31, status: 'active',
        emailVerified: false, theme: 'dark', editorTheme: 'monokai', fontSize: 14,
      },
    ];

    await this._db.bulkAdd(STORES.USERS, seedUsers);
    console.log('[AlphaDB] Seeded ' + seedUsers.length + ' users');
  }

  /* ─── High-level operations ─── */

  async loginUser(email, password) {
    const user = await this.users.findByEmail(email);
    if (!user || user.password !== password) {
      return { success: false, message: 'Invalid email or password.' };
    }
    if (user.status === 'banned') {
      return { success: false, message: 'This account has been suspended.' };
    }

    // Update last active
    user.lastActive = new Date().toISOString();
    await this.users.update(user);

    // Create session record
    const token = genId();
    await this._db.add(STORES.SESSIONS, {
      userId: user.id,
      token,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 86400000).toISOString(),
    });

    const sessionUser = { ...user };
    delete sessionUser.password;
    Storage.set('alphacodex_current_user', sessionUser);
    Storage.set('alphacodex_session_token', token);

    // Award "first login" notification
    await this.notifications.create(user.id, 'welcome', 'Welcome back to AlphaCodex! 🎉', '/dashboard.html');

    return { success: true, user: sessionUser };
  }

  async registerUser(userData) {
    const existingEmail = await this.users.findByEmail(userData.email);
    if (existingEmail) return { success: false, message: 'An account with this email already exists.' };

    const existingUsername = await this.users.findByUsername(userData.username);
    if (existingUsername) return { success: false, message: 'This username is already taken.' };

    const user = await this.users.create(userData);
    const sessionUser = { ...user };
    delete sessionUser.password;
    Storage.set('alphacodex_current_user', sessionUser);

    // Award first-login badge (async, don't await)
    this.badges.awardBadge(user.id, 'first-solve').catch(() => {});
    await this.notifications.create(user.id, 'welcome', 'Welcome to AlphaCodex! Start solving problems 🚀', '/dashboard.html');

    return { success: true, user: sessionUser };
  }

  async submitSolution(userId, problemId, language, code, status) {
    // Record submission
    const submission = await this.submissions.create({ userId, problemId, language, code, status });

    // Update user stats
    const user = await this.users.findById(userId);
    if (!user) return submission;

    user.totalSubmissions = (user.totalSubmissions || 0) + 1;

    if (status === 'Accepted') {
      const prog = await this.progress.markSolved(userId, problemId, language);

      if (prog.isNew) {
        user.solved = (user.solved || 0) + 1;
        user.acceptedSubmissions = (user.acceptedSubmissions || 0) + 1;
        user.solvedProblems = [...(user.solvedProblems || []), problemId];

        // Points: Easy=10, Medium=20, Hard=40
        // Determined by problem id range (simple heuristic)
        const pts = problemId <= 40 ? 10 : problemId <= 70 ? 20 : 40;
        user.points = (user.points || 0) + pts;

        // Streak update
        await this.users.updateStreak(userId);

        // Badge checks
        await this._checkAndAwardBadges(userId, user);

        // Notification
        await this.notifications.create(userId, 'solve', `Problem #${problemId} solved! +${pts} pts 🎉`, '/dashboard.html');
      }
    }

    await this.users.update(user);

    // Update session
    const updatedSession = { ...user };
    delete updatedSession.password;
    Storage.set('alphacodex_current_user', updatedSession);

    return submission;
  }

  async _checkAndAwardBadges(userId, user) {
    const solved = user.solved || 0;
    const streak = user.streak || 0;

    if (solved >= 1)   await this.badges.awardBadge(userId, 'first-solve');
    if (solved >= 10)  await this.badges.awardBadge(userId, 'solve-10');
    if (solved >= 50)  await this.badges.awardBadge(userId, 'solve-50');
    if (solved >= 100) await this.badges.awardBadge(userId, 'solve-100');
    if (solved >= 500) await this.badges.awardBadge(userId, 'solve-500');
    if (streak >= 7)   await this.badges.awardBadge(userId, 'streak-7');
    if (streak >= 30)  await this.badges.awardBadge(userId, 'streak-30');
    if (streak >= 100) await this.badges.awardBadge(userId, 'streak-100');

    // Check languages used
    const progress = await this.progress.getSolvedByUser(userId);
    const langs = new Set(progress.flatMap(p => p.languages || []));
    if (langs.size >= 5) await this.badges.awardBadge(userId, 'multilingual');
  }

  async getDashboardData(userId) {
    const [user, submissions, progress, userBadges] = await Promise.all([
      this.users.findById(userId),
      this.submissions.getByUser(userId),
      this.progress.getSolvedByUser(userId),
      this.badges.getUserBadges(userId),
    ]);

    if (!user) return null;

    const accepted = submissions.filter(s => s.status === 'Accepted');
    const recentSubs = submissions
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 10);

    // Language breakdown from progress
    const langMap = {};
    progress.forEach(p => {
      (p.languages || [p.language]).forEach(lang => {
        langMap[lang] = (langMap[lang] || 0) + 1;
      });
    });

    // Activity heatmap (last 70 days)
    const heatmap = {};
    const now = Date.now();
    for (let i = 0; i < 70; i++) {
      const d = new Date(now - i * 86400000).toISOString().split('T')[0];
      heatmap[d] = 0;
    }
    submissions.forEach(s => {
      const d = s.createdAt.split('T')[0];
      if (d in heatmap) heatmap[d]++;
    });

    return {
      user,
      stats: {
        solved:      user.solved || 0,
        points:      user.points || 0,
        streak:      user.streak || 0,
        totalSubs:   submissions.length,
        acceptance:  submissions.length ? Math.round((accepted.length / submissions.length) * 100) : 0,
      },
      recentSubmissions: recentSubs,
      languageBreakdown: langMap,
      heatmap,
      badges: userBadges,
    };
  }

  async getAdminStats() {
    const [users, subs, prog] = await Promise.all([
      this.users.getAll(),
      this.submissions.getAll ? this._db.getAll(STORES.SUBMISSIONS) : [],
      this._db.getAll(STORES.PROGRESS),
    ]);

    const students  = users.filter(u => u.role === 'student');
    const accepted  = subs.filter(s => s.status === 'Accepted');
    const today = new Date().toISOString().split('T')[0];
    const dau = subs.filter(s => s.createdAt && s.createdAt.startsWith(today));

    // Language popularity
    const langPop = {};
    subs.forEach(s => { langPop[s.language] = (langPop[s.language] || 0) + 1; });

    // Daily subs last 7 days
    const daily = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000).toISOString().split('T')[0];
      daily[d] = subs.filter(s => s.createdAt && s.createdAt.startsWith(d)).length;
    }

    return {
      totalUsers:        users.length,
      totalStudents:     students.length,
      totalSubmissions:  subs.length,
      acceptedSubs:      accepted.length,
      acceptanceRate:    subs.length ? Math.round((accepted.length / subs.length) * 100) : 0,
      dailyActiveUsers:  dau.length,
      problemsSolved:    prog.length,
      langPopularity:    langPop,
      dailySubmissions:  daily,
    };
  }
}

/* ═══════════════════════════════════════════════════════════
   GLOBAL INSTANCE
   ═══════════════════════════════════════════════════════════ */
const AlphaDB = new AlphaCodexDatabase();

/* Auto-initialize when DOM is ready */
document.addEventListener('DOMContentLoaded', () => {
  AlphaDB.init().catch(err => console.error('[AlphaDB] Init error:', err));
});
