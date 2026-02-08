import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

interface EmailConfig {
  smtpHost: string;
  smtpPort: string;
  encryption: 'none' | 'tls' | 'ssl';
  username: string;
  password: string;
  fromEmail: string;
  fromName: string;
}

@Component({
  selector: 'app-email-config',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './email-config.component.html',
  styleUrl: './email-config.component.scss'
})
export class EmailConfigComponent {
  config: EmailConfig = {
    smtpHost: '',
    smtpPort: '587',
    encryption: 'tls',
    username: '',
    password: '',
    fromEmail: '',
    fromName: 'Maintenance System',
  };

  testEmail = '';
  isTesting = false;
  testResult: 'success' | 'error' | null = null;
  testMessage = '';
  isSaved = false;
  showSaveDialog = false;
  errors: Partial<Record<keyof EmailConfig, string>> = {};

  handleInputChange(field: keyof EmailConfig, value: string): void {
    (this.config as any)[field] = value;
    this.isSaved = false;
    if (this.errors[field]) {
      this.errors = { ...this.errors, [field]: '' };
    }
  }

  validateConfig(): boolean {
    const newErrors: Partial<Record<keyof EmailConfig, string>> = {};

    if (!this.config.smtpHost) newErrors.smtpHost = 'SMTP Host is required';
    if (!this.config.smtpPort) newErrors.smtpPort = 'SMTP Port is required';
    if (!this.config.username) newErrors.username = 'Username is required';
    if (!this.config.password) newErrors.password = 'Password is required';
    if (!this.config.fromEmail) {
      newErrors.fromEmail = 'From Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.config.fromEmail)) {
      newErrors.fromEmail = 'Invalid email format';
    }
    if (!this.config.fromName) newErrors.fromName = 'From Name is required';

    this.errors = newErrors;
    return Object.keys(newErrors).length === 0;
  }

  handleSave(): void {
    if (this.validateConfig()) {
      this.showSaveDialog = true;
    }
  }

  confirmSave(): void {
    console.log('Saving email configuration:', this.config);
    this.isSaved = true;
    this.showSaveDialog = false;
    this.testResult = null;
  }

  handleTestEmail(): void {
    if (!this.testEmail) {
      this.testResult = 'error';
      this.testMessage = 'Please enter a test email address';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.testEmail)) {
      this.testResult = 'error';
      this.testMessage = 'Invalid email format';
      return;
    }

    if (!this.validateConfig()) {
      this.testResult = 'error';
      this.testMessage = 'Please fill in all required fields correctly';
      return;
    }

    this.isTesting = true;
    this.testResult = null;

    setTimeout(() => {
      this.isTesting = false;
      this.testResult = 'success';
      this.testMessage = `Test email sent successfully to ${this.testEmail}`;
    }, 2000);
  }

  handleReset(): void {
    this.config = {
      smtpHost: '',
      smtpPort: '587',
      encryption: 'tls',
      username: '',
      password: '',
      fromEmail: '',
      fromName: 'Maintenance System',
    };
    this.errors = {};
    this.isSaved = false;
    this.testResult = null;
  }
}
