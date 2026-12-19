import { Injectable } from '@angular/core';

const TOKEN_KEY = 'esap_token';
const LOGIN_KEY = 'esap_login';
const ROLES_KEY = 'esap_roles';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  private getItem(key: string): string | null {
    if (typeof localStorage === 'undefined') {
      return null;
    }
    return localStorage.getItem(key);
  }

  private setItem(key: string, value: string): void {
    if (typeof localStorage === 'undefined') {
      return;
    }
    localStorage.setItem(key, value);
  }

  private removeItem(key: string): void {
    if (typeof localStorage === 'undefined') {
      return;
    }
    localStorage.removeItem(key);
  }

  signOut(): void {
    this.removeItem(TOKEN_KEY);
    this.removeItem(LOGIN_KEY);
    this.removeItem(ROLES_KEY);
  }

  saveToken(token: string): void {
    this.removeItem(TOKEN_KEY);
    this.setItem(TOKEN_KEY, token);
  }

  getToken(): string | null {
    return this.getItem(TOKEN_KEY);
  }

  saveLogin(login: string): void {
    this.removeItem(LOGIN_KEY);
    this.setItem(LOGIN_KEY, login);
  }

  getLogin(): string | null {
    return this.getItem(LOGIN_KEY);
  }

  saveRoles(roles: string | string[]): void {
    const value = Array.isArray(roles) ? JSON.stringify(roles) : roles;
    this.removeItem(ROLES_KEY);
    this.setItem(ROLES_KEY, value);
  }

  getRoles(): string[] {
    const raw = this.getItem(ROLES_KEY);
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return raw ? [raw] : [];
    }
  }

  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
