import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';

  constructor(private router: Router) {
    console.log('Login component initialized');
  }

  onLogin() {
    alert('Login button clicked!');
    console.log('Email:', this.email);
    console.log('Password:', this.password);
    
    // Get registered users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user exists
    const user = users.find((u: any) => u.email === this.email && u.password === this.password);
    
    if (user) {
      alert('Login successful!');
      this.router.navigate(['/home']);
    } else {
      alert('Invalid credentials! Please register first.');
    }
  }
}

