import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forgot-password',
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPassword {
  email = '';
  newPassword = '';
  showNewPassword = false;

  constructor(private router: Router) {}

  resetPassword() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex((u: any) => u.email === this.email);

    if (userIndex === -1) {
      alert('Email not found! Please register first.');
      return;
    }

    if (!this.showNewPassword) {
      this.showNewPassword = true;
      alert('Email found! Enter your new password.');
      return;
    }

    if (!this.newPassword) {
      alert('Please enter a new password!');
      return;
    }

    users[userIndex].password = this.newPassword;
    localStorage.setItem('users', JSON.stringify(users));
    alert('Password reset successful! Please login.');
    this.router.navigate(['/login']);
  }
}
