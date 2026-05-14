export type AuthTokenPayload = {
  token: string;
  username: string;
  fullName: string;
  roles: string[];
};

const TOKEN_KEY = 'smarthr_token';
const PROFILE_KEY = 'smarthr_profile';

export function storeAuth(payload: AuthTokenPayload) {
  localStorage.setItem(TOKEN_KEY, payload.token);
  localStorage.setItem(PROFILE_KEY, JSON.stringify({ username: payload.username, fullName: payload.fullName, roles: payload.roles }));
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getProfile() {
  const raw = localStorage.getItem(PROFILE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { username: string; fullName: string; roles: string[] };
  } catch {
    return null;
  }
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(PROFILE_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function hasRole(role: string) {
  return getProfile()?.roles.some((item) => item === role) ?? false;
}
