import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service'; //

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrls: ['./signup.scss']
})
export class Signup {
  private authService = inject(AuthService);
  private router = inject(Router);

  // This object is now perfectly bound to your HTML inputs via [(ngModel)]
  signupData = {
    name: '',
    email: '',
    password: ''
  };

  onSignup() {
    // Check if fields are empty before sending to backend
    if (!this.signupData.name || !this.signupData.email || !this.signupData.password) {
      alert('Please fill in all fields');
      return;
    }

    // Call the PostgreSQL backend
    this.authService.register(this.signupData).subscribe({
      next: (res) => {
        alert('Account created! Please log in.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        // Show the specific error from authController.js (e.g., "User already exists")
        alert(err.error?.msg || 'Signup failed. Try again.');
      }
    });
  }
}