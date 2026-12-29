import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { API_BASE_URL } from '../config/api.config';
import { LanguageService } from './language.service';

export interface AdminUser {
  email: string;
  name: string;
  role: string;
  avatar: string;
}

export type AdminLoginErrorKey =
  | 'missing'
  | 'rate_limited'
  | 'server'
  | 'invalid'
  | 'unexpected'
  | 'network';

export interface AdminLogoutResult {
  revokedRemote: boolean;
  status?: number;
}

interface StoredAdminSession {
  token: string;
  admin: AdminUser;
}

@Injectable({
  providedIn: 'root',
})
export class AdminAuthService {
  private readonly AUTH_KEY = 'getfit_admin_session';
  private readonly LEGACY_PASS_KEY = 'getfit_admin_pass';
  private readonly AUTH_API_URL = `${API_BASE_URL}/api/auth`;
  private readonly router = inject(Router);
  private readonly langService = inject(LanguageService);

  readonly isLoggedIn = signal<boolean>(false);
  readonly currentAdmin = signal<AdminUser | null>(null);

  constructor() {
    // Purge any legacy plaintext password left in localStorage by older builds
    try {
      localStorage.removeItem(this.LEGACY_PASS_KEY);
    } catch {
      // Ignore storage access errors
    }
    this.ensureValidSession();
  }

  private decodeJwtPayload(token: string): Record<string, unknown> | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const pad = base64.length % 4;
      if (pad) {
        base64 += '='.repeat(4 - pad);
      }
      const parsed = JSON.parse(atob(base64));
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  }

  private isJwtUnexpiredAndAdmin(token: string): boolean {
    const payload = this.decodeJwtPayload(token);
    if (
      !payload ||
      payload['role'] !== 'admin' ||
      payload['aud'] !== 'getfit-admin' ||
      typeof payload['exp'] !== 'number'
    ) {
      return false;
    }
    return payload['exp'] * 1000 > Date.now();
  }

  private clearSessionStorageAndState(): void {
    try {
      sessionStorage.removeItem(this.AUTH_KEY);
    } catch {
      // Ignore storage errors
    }
    this.isLoggedIn.set(false);
    this.currentAdmin.set(null);
  }

  /**
   * Re-validates the stored admin JWT live against expiry, role, and audience.
   * Clears sessionStorage and reactive auth state if missing or expired.
   */
  ensureValidSession(): boolean {
    try {
      const rawSession = sessionStorage.getItem(this.AUTH_KEY);
      if (!rawSession) {
        this.clearSessionStorageAndState();
        return false;
      }

      const parsed: StoredAdminSession = JSON.parse(rawSession);
      if (
        !parsed ||
        typeof parsed.token !== 'string' ||
        !parsed.admin ||
        !this.isJwtUnexpiredAndAdmin(parsed.token)
      ) {
        this.clearSessionStorageAndState();
        return false;
      }

      this.isLoggedIn.set(true);
      this.currentAdmin.set(parsed.admin);
      return true;
    } catch {
      this.clearSessionStorageAndState();
      return false;
    }
  }

  getAuthToken(): string | null {
    try {
      const rawSession = sessionStorage.getItem(this.AUTH_KEY);
      if (!rawSession) {
        this.clearSessionStorageAndState();
        return null;
      }
      const parsed: StoredAdminSession = JSON.parse(rawSession);
      if (!parsed?.token || !this.isJwtUnexpiredAndAdmin(parsed.token)) {
        this.clearSessionStorageAndState();
        return null;
      }
      return parsed.token;
    } catch {
      this.clearSessionStorageAndState();
      return null;
    }
  }

  /**
   * Called automatically when any Admin API responds with 401/403 or when token expires.
   */
  forceExpireSession(): void {
    this.clearSessionStorageAndState();
    if (!this.router.url.startsWith('/admin/login')) {
      void this.router.navigate(['/admin/login']);
    }
  }

  async login(
    email: string,
    pass: string
  ): Promise<{ success: boolean; errorKey?: AdminLoginErrorKey }> {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !pass) {
      return { success: false, errorKey: 'missing' };
    }

    try {
      const response = await fetch(`${this.AUTH_API_URL}/admin-login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: cleanEmail,
          password: pass,
        }),
      });

      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      let data: any = null;
      if (contentType.includes('application/json')) {
        try {
          data = await response.json();
        } catch {
          data = null;
        }
      } else {
        return {
          success: false,
          errorKey: response.status >= 500 ? 'server' : 'unexpected',
        };
      }

      if (
        response.ok &&
        data?.success === true &&
        typeof data.token === 'string' &&
        this.isJwtUnexpiredAndAdmin(data.token)
      ) {
        const admin: AdminUser = {
          email: data.admin?.email || cleanEmail,
          name: data.admin?.name || 'Administrator',
          role: data.admin?.role || 'Super Administrator',
          avatar:
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        };
        const sessionPayload: StoredAdminSession = {
          token: data.token,
          admin,
        };
        sessionStorage.setItem(this.AUTH_KEY, JSON.stringify(sessionPayload));
        this.isLoggedIn.set(true);
        this.currentAdmin.set(admin);
        return { success: true };
      }

      if (response.status === 429) {
        return { success: false, errorKey: 'rate_limited' };
      }

      if (response.status >= 500) {
        return { success: false, errorKey: 'server' };
      }

      if (response.status === 400 || response.status === 401 || response.status === 403) {
        return { success: false, errorKey: 'invalid' };
      }

      return { success: false, errorKey: 'unexpected' };
    } catch {
      return { success: false, errorKey: 'network' };
    }
  }

  /**
   * Revokes admin JWTs server-side via POST /api/auth/admin-logout (bumps the admin
   * token version, invalidating ALL admin sessions). Only 2xx or 401 responses
   * confirm remote revocation; 5xx, 429, or network failures return revokedRemote: false.
   */
  async revokeRemoteSessions(): Promise<AdminLogoutResult> {
    const token = this.getAuthToken();
    if (!token) {
      return { revokedRemote: false };
    }
    try {
      const response = await fetch(`${this.AUTH_API_URL}/admin-logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        keepalive: true,
      });
      if (response.ok || response.status === 401) {
        return { revokedRemote: true, status: response.status };
      }
      return { revokedRemote: false, status: response.status };
    } catch {
      return { revokedRemote: false };
    }
  }

  /**
   * Attempts remote revocation via POST /api/auth/admin-logout.
   * When keepSessionOnRemoteFailure is true and remote revocation fails, keeps the
   * local session active so the admin stays on the dashboard and can retry.
   */
  async logout(
    redirectTo: string = '/',
    options?: { keepSessionOnRemoteFailure?: boolean }
  ): Promise<AdminLogoutResult> {
    const result = await this.revokeRemoteSessions();
    if (result.revokedRemote || !options?.keepSessionOnRemoteFailure) {
      this.clearSessionStorageAndState();
      void this.router.navigate([redirectTo]);
    }
    return result;
  }
}