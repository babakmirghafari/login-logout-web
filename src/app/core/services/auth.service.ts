import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface AuthUser {
  email: string;
  isFirstLogin: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated = false;
  private currentUser: AuthUser | null = null;

  private readonly DEMO_USERS: Record<string, { password: string; isFirstLogin: boolean }> = {
    'firsttime@example.com': { password: 'password', isFirstLogin: true },
    'regular@example.com': { password: 'password', isFirstLogin: false },
    'john.doe@example.com': { password: 'password', isFirstLogin: false }
  };

  constructor(private router: Router) {}

  login(email: string, password: string): { success: boolean; isFirstLogin: boolean } {
    if (!email || !password) {
      return { success: false, isFirstLogin: false };
    }

    const user = this.DEMO_USERS[email];
    const isFirstLogin = user ? user.isFirstLogin : false;

    this.currentUser = { email, isFirstLogin };

    if (isFirstLogin) {
      this.isAuthenticated = false;
      return { success: true, isFirstLogin: true };
    }

    this.isAuthenticated = true;
    return { success: true, isFirstLogin: false };
  }

  completePasswordChange(): void {
    this.isAuthenticated = true;
    if (this.currentUser) {
      this.currentUser.isFirstLogin = false;
    }
  }

  logout(): void {
    this.isAuthenticated = false;
    this.currentUser = null;
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated;
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUser;
  }
}
