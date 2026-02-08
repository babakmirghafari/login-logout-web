import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

interface User {
  id: number;
  username: string;
  name: string;
  email: string;
  status: 'Active' | 'Locked';
  lastLogin: string;
  failedAttempts: number;
}

@Component({
  selector: 'app-password-management',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './password-management.component.html',
  styleUrl: './password-management.component.scss'
})
export class PasswordManagementComponent {
  users: User[] = [
    { id: 1, username: 'john.doe', name: 'John Doe', email: 'john.doe@example.com', status: 'Active', lastLogin: 'Jan 11, 2026', failedAttempts: 0 },
    { id: 2, username: 'jane.smith', name: 'Jane Smith', email: 'jane.smith@example.com', status: 'Active', lastLogin: 'Jan 10, 2026', failedAttempts: 1 },
    { id: 3, username: 'bob.wilson', name: 'Bob Wilson', email: 'bob.wilson@example.com', status: 'Locked', lastLogin: 'Jan 8, 2026', failedAttempts: 5 },
    { id: 4, username: 'alice.brown', name: 'Alice Brown', email: 'alice.brown@example.com', status: 'Active', lastLogin: 'Jan 11, 2026', failedAttempts: 0 },
    { id: 5, username: 'mike.davis', name: 'Mike Davis', email: 'mike.davis@example.com', status: 'Locked', lastLogin: 'Jan 7, 2026', failedAttempts: 3 },
  ];

  searchTerm = '';
  selectedUser: User | null = null;
  dialogAction: 'reset' | 'lock' | 'unlock' | null = null;
  newPassword = '';
  confirmPassword = '';
  resetError = '';

  get filteredUsers(): User[] {
    const term = this.searchTerm.toLowerCase();
    return this.users.filter(user =>
      user.username.toLowerCase().includes(term) ||
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term)
    );
  }

  get totalUsers(): number {
    return this.users.length;
  }

  get activeAccounts(): number {
    return this.users.filter(u => u.status === 'Active').length;
  }

  get lockedAccounts(): number {
    return this.users.filter(u => u.status === 'Locked').length;
  }

  get totalFailedAttempts(): number {
    return this.users.reduce((sum, u) => sum + u.failedAttempts, 0);
  }

  handleAction(user: User, action: 'reset' | 'lock' | 'unlock'): void {
    this.selectedUser = user;
    this.dialogAction = action;
    this.newPassword = '';
    this.confirmPassword = '';
    this.resetError = '';
  }

  confirmAction(): void {
    if (!this.selectedUser) return;

    if (this.dialogAction === 'reset') {
      if (!this.newPassword || !this.confirmPassword) {
        this.resetError = 'Both password fields are required';
        return;
      }
      if (this.newPassword.length < 8) {
        this.resetError = 'Password must be at least 8 characters long';
        return;
      }
      if (this.newPassword !== this.confirmPassword) {
        this.resetError = 'Passwords do not match';
        return;
      }
    }

    this.users = this.users.map(user => {
      if (user.id === this.selectedUser!.id) {
        if (this.dialogAction === 'reset') {
          return { ...user, failedAttempts: 0, status: 'Active' as const };
        } else if (this.dialogAction === 'lock') {
          return { ...user, status: 'Locked' as const };
        } else if (this.dialogAction === 'unlock') {
          return { ...user, status: 'Active' as const, failedAttempts: 0 };
        }
      }
      return user;
    });

    this.cancelAction();
  }

  cancelAction(): void {
    this.dialogAction = null;
    this.selectedUser = null;
    this.newPassword = '';
    this.confirmPassword = '';
    this.resetError = '';
  }
}
