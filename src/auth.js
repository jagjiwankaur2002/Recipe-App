const STORAGE_KEY = 'recipeapp_auth_v1';

function safeJsonParse(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

export function getCurrentUser() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const data = safeJsonParse(raw);
  return data?.user ?? null;
}

export function signupWithEmail({ name, email, password }) {
  if (!name || !email || !password) {
    throw new Error('Missing required fields.');
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const user = {
    id: `local_${Date.now()}`,
    provider: 'password',
    name: String(name).trim(),
    email: normalizedEmail,
    createdAt: new Date().toISOString(),
  };

  // Note: This is a local-only demo auth store (not secure). Replace with a real backend/Firebase.
  const record = { user, password: String(password) };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  return user;
}

export function loginWithEmail({ email, password }) {
  const raw = localStorage.getItem(STORAGE_KEY);
  const record = safeJsonParse(raw);

  if (!record?.user || !record?.password) {
    throw new Error('No account found. Create an account first.');
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  if (normalizedEmail !== String(record.user.email).toLowerCase()) {
    throw new Error('Email not found.');
  }
  if (String(password) !== String(record.password)) {
    throw new Error('Incorrect password.');
  }

  return record.user;
}

export function continueWithGoogleMock() {
  const user = {
    id: `google_${Date.now()}`,
    provider: 'google',
    name: 'Google User',
    email: 'google.user@example.com',
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, password: null }));
  return user;
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY);
}

