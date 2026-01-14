import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; 
import { AuthService } from '../services/auth.service'; // Import the service you created

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    RouterLink 
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  // Use 'inject' for a cleaner standalone component approach
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  onLogin() {
    this.errorMessage = '';
    
    if (this.email && this.password) {
      this.isLoading = true;

      const credentials = {
        email: this.email,
        password: this.password
      };

      // Call your Node.js backend on port 5000
      this.authService.login(credentials).subscribe({
        next: (res) => {
          this.isLoading = false;
          // Token is automatically saved in localStorage by AuthService
          this.router.navigate(['/home']); 
        },
        error: (err) => {
          this.isLoading = false;
          // Show the specific error message from your authController.js
          this.errorMessage = err.error?.msg || 'Invalid email or password. Please try again.';
        }
      });
    } else {
      this.errorMessage = 'Please enter your email and password';
    }
  }
}