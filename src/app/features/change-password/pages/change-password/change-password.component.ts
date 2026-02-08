import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss'
})
export class ChangePasswordComponent {
  currentPassword = '';
  newPassword = '';
  confirmPassword = '';
  error = '';
  username = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    const user = this.authService.getCurrentUser();
    this.username = user?.email || '';
  }

  onSubmit(): void {
    this.error = '';

    if (!this.currentPassword || !this.newPassword || !this.confirmPassword) {
      this.error = 'change_password.error_all_required';
      return;
    }

    if (this.newPassword.length < 8) {
      this.error = 'change_password.error_min_length';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.error = 'change_password.error_no_match';
      return;
    }

    if (this.currentPassword === this.newPassword) {
      this.error = 'change_password.error_same';
      return;
    }

    this.authService.completePasswordChange();
    this.router.navigate(['/app/home']);
  }
}
