import * as yup from 'yup';

const AUTH_TOKEN_KEY = 'iview_auth_token';

export const getAuthToken = () => {
  try {
    return sessionStorage.getItem(AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setAuthToken = (token: string) => {
  try {
    sessionStorage.setItem(AUTH_TOKEN_KEY, token);
  } catch {
    // ignore storage exceptions in restricted environments
  }
};

export const removeAuthToken = () => {
  try {
    sessionStorage.removeItem(AUTH_TOKEN_KEY);
  } catch {
    // ignore storage exceptions in restricted environments
  }
};

export const createJwtToken = () => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(
    JSON.stringify({
      exp: Math.floor(Date.now() / 1000) + 3600,
      iat: Math.floor(Date.now() / 1000),
    })
  );
  return `${header}.${payload}.signature`;
};

export const clearAuthCookies = () => {
  document.cookie = 'refreshToken=; Max-Age=0; path=/; secure; sameSite=strict';
};

export const isTokenExpired = (token: string) => {
  try {
    const [, payload] = token.split('.');
    if (!payload) return true;
    const decoded = JSON.parse(atob(payload));
    return decoded.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

export const refreshAuthToken = async () => {
  try {
    const response = await fetch(`${(import.meta.env.VITE_API_BASE_URL as string)}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) {
      return false;
    }
    const data = await response.json();
    setAuthToken(data.accessToken);
    return true;
  } catch {
    return false;
  }
};

export const sanitizeInput = (value: string) => value.replace(/<[^>]*>/g, '').trim();

export const createPasswordSchema = () =>
  yup.string().required('Password is required').min(8, 'Minimum 8 characters');
