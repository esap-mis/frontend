import { useCallback } from 'react';

const TOKEN_KEY = 'AuthToken';
const USERNAME_KEY = 'AuthUsername';
const ROLE_KEY = 'Role';

export function saveToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function saveLogin(login: string) {
  localStorage.setItem(USERNAME_KEY, login);
}

export function getLogin(): string | null {
  return localStorage.getItem(USERNAME_KEY);
}

export function saveRoles(roles: string) {
  localStorage.setItem(ROLE_KEY, roles);
}

export function getRoles(): string[] {
  const roles = localStorage.getItem(ROLE_KEY);
  return roles ? roles.split(',') : [];
}

export function signOut() {
  localStorage.clear();
}

export function isAuthenticated(): boolean {
  return Boolean(getToken());
}

export function hasRole(role: string): boolean {
  return getRoles().includes(role);
}

export function useAuth() {
  const signOutHandler = useCallback(() => {
    signOut();
    window.location.href = '/login';
  }, []);

  return {
    saveToken,
    getToken,
    removeToken,
    saveLogin,
    getLogin,
    saveRoles,
    getRoles,
    signOut: signOutHandler,
    isAuthenticated,
    hasRole,
  };
}
