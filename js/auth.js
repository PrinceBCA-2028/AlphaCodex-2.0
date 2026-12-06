/* Supabase Auth boundary for the static GitHub Pages frontend. */
'use strict';

const AUTH_KEYS = {
  ATTEMPTED: 'alphacodex_attempted',
  BOOKMARKS: 'alphacodex_bookmarks',
};

const AUTH_SCRIPT_URL = document.currentScript
  ? document.currentScript.src
  : new URL('js/auth.js', window.location.href).href;
const SUPABASE_CONFIG_URL = new URL('supabase-config.js?v=20261206', AUTH_SCRIPT_URL).href;
const SUPABASE_SDK_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
const PRODUCTION_SITE_URL = 'https://princebca-2028.github.io/AlphaCodex-2.0/';

let configPromise = null;
let clientPromise = null;
let currentUser = null;

function isServerSecretKey(key) {
  if (/^(sb_secret_|service_role)/i.test(key)) return true;
  const tokenParts = key.split('.');
  if (tokenParts.length !== 3) return false;
  try {
    const payload = JSON.parse(atob(tokenParts[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.role === 'service_role';
  } catch (error) {
    return false;
  }
}

function loadScript(src, dataAttribute) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[${dataAttribute}]`);
    if (existing) {
      existing.addEventListener('load', resolve, { once: true });
      existing.addEventListener('error', () => reject(new Error(`Unable to load ${src}`)), { once: true });
      if (existing.dataset.loaded === 'true') resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.setAttribute(dataAttribute, '');
    script.addEventListener('load', () => {
      script.dataset.loaded = 'true';
      resolve();
    }, { once: true });
    script.addEventListener('error', () => reject(new Error(`Unable to load ${src}`)), { once: true });
    document.head.appendChild(script);
  });
}

async function getSupabaseConfig() {
  if (!configPromise) {
    configPromise = (async () => {
      if (!window.ALPHACODEX_SUPABASE_CONFIG) {
        await loadScript(SUPABASE_CONFIG_URL, 'data-alphacodex-supabase-config');
      }

      const config = window.ALPHACODEX_SUPABASE_CONFIG;
      if (!config || !config.url || !config.publishableKey) return null;
      if (isServerSecretKey(config.publishableKey)) {
        throw new Error('A service_role/secret key cannot be used in frontend configuration. Use the publishable or anon key.');
      }

      const url = new URL(config.url);
      const localHost = ['localhost', '127.0.0.1'].includes(url.hostname);
      const isLocalFrontend = ['localhost', '127.0.0.1'].includes(window.location.hostname);
      if (localHost && !isLocalFrontend) {
        throw new Error('Production Supabase configuration cannot use a localhost URL.');
      }
      if (url.protocol !== 'https:' && !(localHost && isLocalFrontend)) {
        throw new Error('Supabase must use HTTPS outside local development.');
      }

      return config;
    })().catch(error => {
      configPromise = null;
      throw error;
    });
  }
  return configPromise;
}

async function isSupabaseConfigured() {
  const config = await getSupabaseConfig();
  return Boolean(config);
}

async function showAuthSetupStatus(elementId) {
  const notice = document.getElementById(elementId);
  if (!notice) return;
  try {
    if (await isSupabaseConfigured()) return;
    notice.textContent = 'Authentication is not configured yet. Add the Supabase project URL and publishable key to js/supabase-config.js.';
  } catch (error) {
    notice.textContent = `Authentication configuration error: ${error.message}`;
  }
  notice.classList.add('show');
}

async function getSupabaseClient() {
  if (!clientPromise) {
    clientPromise = (async () => {
      const config = await getSupabaseConfig();
      if (!config) {
        throw new Error('Supabase is not configured. Add your project URL and publishable key in js/supabase-config.js.');
      }

      if (!window.supabase) {
        await loadScript(SUPABASE_SDK_URL, 'data-alphacodex-supabase-sdk');
      }
      if (!window.supabase || typeof window.supabase.createClient !== 'function') {
        throw new Error('Supabase client library did not load. Check your network connection and CDN access.');
      }

      return window.supabase.createClient(config.url, config.publishableKey, {
        auth: {
          autoRefreshToken: true,
          detectSessionInUrl: true,
          flowType: 'pkce',
          persistSession: true,
        },
      });
    })().catch(error => {
      clientPromise = null;
      throw error;
    });
  }
  return clientPromise;
}

function getAuthRedirectUrl(page) {
  if (['localhost', '127.0.0.1'].includes(window.location.hostname)) {
    return new URL(page, window.location.href).href;
  }
  return new URL(page, PRODUCTION_SITE_URL).href;
}

function getSafeNextPath(fallback = 'dashboard.html') {
  const requested = new URLSearchParams(window.location.search).get('next');
  if (!requested || requested.startsWith('/') || requested.includes('\\') || requested.includes(':')) {
    return fallback;
  }

  const destination = new URL(requested, window.location.href);
  if (destination.origin !== window.location.origin || !/^[a-z0-9-]+\.html$/i.test(destination.pathname.split('/').pop())) {
    return fallback;
  }
  return `${destination.pathname.split('/').pop()}${destination.search}${destination.hash}`;
}

function mapProfile(authUser, profile) {
  return {
    id: authUser.id,
    name: profile.full_name,
    full_name: profile.full_name,
    username: profile.username,
    email: profile.email,
    avatar_url: profile.avatar_url,
    level: profile.experience_level,
    language: profile.preferred_language,
    role: authUser.app_metadata && authUser.app_metadata.role === 'admin' ? 'admin' : 'user',
  };
}

async function loadCurrentProfile(client, authUser) {
  const { data, error } = await client
    .from('profiles')
    .select('id, full_name, username, email, avatar_url, experience_level, preferred_language, created_at')
    .eq('id', authUser.id)
    .maybeSingle();

  if (error) {
    currentUser = null;
    if (error.code === '42501' || error.status === 401 || error.status === 403) {
      throw new Error('Your profile query was denied. Run database/supabase-profiles.sql and verify the authenticated own-profile SELECT policy is active.');
    }
    if (error.code === '42P01' || error.code === 'PGRST205' || error.code === '42703' || error.code === 'PGRST204') {
      throw new Error('The Supabase profiles table or required columns are missing. Run database/supabase-profiles.sql in the Supabase SQL Editor.');
    }
    console.error('Supabase profile query failed:', error.code || 'unknown error', error.message || 'No error detail returned.');
    throw new Error('The profile query failed. Check the browser console for the Supabase error code, then verify the profiles schema and RLS policies.');
  }
  if (!data) {
    currentUser = null;
    throw new Error('No profile row exists for this account. Run the backfill section in database/supabase-profiles.sql, then verify the signup trigger is active.');
  }

  currentUser = mapProfile(authUser, data);
  return currentUser;
}

async function refreshCurrentUser() {
  const client = await getSupabaseClient();
  const { data: sessionData, error: sessionError } = await client.auth.getSession();
  if (sessionError) {
    currentUser = null;
    throw new Error(sessionError.message || 'Unable to load your authentication session.');
  }
  if (!sessionData.session) {
    currentUser = null;
    return null;
  }

  const { data, error } = await client.auth.getUser();
  if (error) {
    currentUser = null;
    throw new Error(error.message || 'Unable to verify your session.');
  }
  if (!data.user) {
    currentUser = null;
    return null;
  }
  return loadCurrentProfile(client, data.user);
}

function getCurrentUser() {
  return currentUser;
}

function isLoggedIn() {
  return Boolean(currentUser);
}

function isAdmin() {
  return Boolean(currentUser && currentUser.role === 'admin');
}

function getAuthErrorMessage(error, action) {
  const message = (error && error.message) || 'The authentication request could not be completed.';
  const code = error && error.code;

  if (code === '23505' || /profiles_username/i.test(message) || /username.*(taken|duplicate|already exists)/i.test(message)) {
    return 'That username is already in use. Choose another username.';
  }
  if (['user_already_exists', 'email_exists', 'email_address_exists'].includes(code) || /user already registered|email.*already.*(registered|exists)/i.test(message)) {
    return 'An account with this email already exists. Sign in or reset your password.';
  }
  if (/invalid login credentials/i.test(message)) {
    return 'Email or password is incorrect.';
  }
  if (/email not confirmed/i.test(message)) {
    return 'Verify your email address using the link we sent before signing in.';
  }
  if (action === 'register' && /database error saving new user/i.test(message)) {
    return 'Supabase could not create the profile. Check the profiles trigger and make sure the username is available.';
  }
  return message;
}

async function login(email, password) {
  try {
    if (typeof email !== 'string' || email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || typeof password !== 'string' || !password || password.length > 128) {
      return { success: false, message: 'Enter a valid email address and password.' };
    }
    const client = await getSupabaseClient();
    const { error } = await client.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (error) return { success: false, message: getAuthErrorMessage(error, 'login') };

    const user = await refreshCurrentUser();
    if (!user) return { success: false, message: 'Supabase did not return an authenticated user.' };
    return { success: true, user };
  } catch (error) {
    return { success: false, message: getAuthErrorMessage(error, 'login') };
  }
}

async function register(userData) {
  try {
    const input = userData && typeof userData === 'object' ? userData : {};
    const fullName = typeof input.name === 'string' ? input.name.trim() : '';
    const username = typeof input.username === 'string' ? input.username.trim().toLowerCase() : '';
    const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : '';
    if (!fullName || fullName.length > 120) {
      return { success: false, message: 'Enter a name between 1 and 120 characters.' };
    }
    if (!/^[a-z0-9_]{3,30}$/.test(username)) {
      return { success: false, message: 'Username must be 3-30 characters using letters, numbers, or underscores.' };
    }
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { success: false, message: 'Enter a valid email address.' };
    }
    if (typeof input.password !== 'string' || input.password.length < 8 || input.password.length > 128) {
      return { success: false, message: 'Password must be between 8 and 128 characters.' };
    }

    const client = await getSupabaseClient();
    const { data, error } = await client.auth.signUp({
      email,
      password: input.password,
      options: {
        data: {
          full_name: fullName,
          username,
          experience_level: ['Beginner', 'Intermediate', 'Advanced'].includes(input.level) ? input.level : 'Beginner',
          preferred_language: typeof input.language === 'string' && input.language.length > 0 && input.language.length <= 60 ? input.language : 'JavaScript',
        },
        emailRedirectTo: getAuthRedirectUrl('login.html?verified=1'),
      },
    });
    if (error) return { success: false, message: getAuthErrorMessage(error, 'register') };
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      return { success: false, message: 'An account with this email already exists. Sign in or reset your password.' };
    }
    if (!data.user) return { success: false, message: 'Supabase did not return a user after signup.' };
    return { success: true, user: data.user, session: data.session };
  } catch (error) {
    return { success: false, message: getAuthErrorMessage(error, 'register') };
  }
}

async function requestPasswordReset(email) {
  try {
    if (typeof email !== 'string' || email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return { success: false, message: 'Enter a valid email address.' };
    }
    const client = await getSupabaseClient();
    const { error } = await client.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: getAuthRedirectUrl('reset-password.html'),
    });
    if (error) return { success: false, message: getAuthErrorMessage(error, 'reset') };
    return { success: true };
  } catch (error) {
    return { success: false, message: getAuthErrorMessage(error, 'reset') };
  }
}

async function updatePassword(password) {
  try {
    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
      return { success: false, message: 'Password must be between 8 and 128 characters.' };
    }
    const client = await getSupabaseClient();
    const { data: userData, error: userError } = await client.auth.getUser();
    if (userError) return { success: false, message: getAuthErrorMessage(userError, 'reset') };
    if (!userData.user) return { success: false, message: 'This password reset link is invalid or has expired. Request a new one.' };

    const { error } = await client.auth.updateUser({ password });
    if (error) return { success: false, message: getAuthErrorMessage(error, 'reset') };
    return { success: true };
  } catch (error) {
    return { success: false, message: getAuthErrorMessage(error, 'reset') };
  }
}

async function logout(redirectTo = 'index.html') {
  try {
    const client = await getSupabaseClient();
    const { error } = await client.auth.signOut();
    if (error) throw error;
    currentUser = null;
    window.location.href = redirectTo;
  } catch (error) {
    showToast(`Unable to sign out: ${getAuthErrorMessage(error, 'logout')}`, 'error');
  }
}

function getAllUsers() {
  return [];
}

async function requireAuth() {
  try {
    const user = await refreshCurrentUser();
    if (user) return true;
    window.location.replace(`login.html?next=${encodeURIComponent(window.location.pathname.split('/').pop() || 'dashboard.html')}`);
    return false;
  } catch (error) {
    showToast(getAuthErrorMessage(error, 'guard'), 'error');
    if (/not configured/i.test(error.message)) {
      window.location.replace(`login.html?next=${encodeURIComponent(window.location.pathname.split('/').pop() || 'dashboard.html')}`);
    }
    return false;
  }
}

async function requireAdmin() {
  if (!await requireAuth()) return false;
  if (isAdmin()) return true;
  showToast('Administrator access is not assigned to this account.', 'error');
  window.location.replace('dashboard.html');
  return false;
}

async function redirectIfLoggedIn() {
  try {
    if (!await isSupabaseConfigured()) return false;
    const user = await refreshCurrentUser();
    if (!user) return false;
    window.location.replace(getSafeNextPath(user.role === 'admin' ? 'admin.html' : 'dashboard.html'));
    return true;
  } catch (error) {
    console.error('Unable to verify the existing Supabase session:', error);
    return false;
  }
}

async function updateNavAuth() {
  const loginBtn = document.getElementById('nav-login-btn');
  const registerBtn = document.getElementById('nav-register-btn');
  const userMenu = document.getElementById('nav-user-menu');
  if (loginBtn) loginBtn.style.display = '';
  if (registerBtn) registerBtn.style.display = '';
  if (userMenu) userMenu.style.display = 'none';

  try {
    if (!await isSupabaseConfigured()) return;
    const user = await refreshCurrentUser();
    if (!user) return;

    if (loginBtn) loginBtn.style.display = 'none';
    if (registerBtn) registerBtn.style.display = 'none';
    if (userMenu) {
      userMenu.style.display = 'flex';
      const name = document.getElementById('nav-username');
      const avatar = document.getElementById('nav-user-avatar');
      if (name) name.textContent = user.name;
      if (avatar) avatar.textContent = getAvatarInitial(user.name);
    }
  } catch (error) {
    console.error('Unable to load the signed-in user navigation:', error);
  }
}

function markProblemAttempted(problemId) {
  if (!Number.isInteger(problemId) || problemId < 1) return [];
  const attempted = Storage.get(AUTH_KEYS.ATTEMPTED) || [];
  if (!attempted.includes(problemId)) {
    attempted.push(problemId);
    Storage.set(AUTH_KEYS.ATTEMPTED, attempted);
  }
  return attempted;
}

function getAttemptedProblems() {
  return Storage.get(AUTH_KEYS.ATTEMPTED) || [];
}

function toggleBookmark(problemId) {
  const bookmarks = Storage.get(AUTH_KEYS.BOOKMARKS) || [];
  const index = bookmarks.indexOf(problemId);
  if (index >= 0) bookmarks.splice(index, 1);
  else bookmarks.push(problemId);
  Storage.set(AUTH_KEYS.BOOKMARKS, bookmarks);
  return bookmarks;
}

function getBookmarkedProblems() {
  return Storage.get(AUTH_KEYS.BOOKMARKS) || [];
}

function isProblemBookmarked(problemId) {
  return getBookmarkedProblems().includes(problemId);
}

document.addEventListener('DOMContentLoaded', updateNavAuth);
