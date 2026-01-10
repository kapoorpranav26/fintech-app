import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import this for inputs
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router) {}

  onLogin() {
    // Simple mock validation
    if (this.email && this.password) {
      // Redirect to Home on success
      this.router.navigate(['/home']);
    } else {
      this.errorMessage = 'Please enter your email and password';
    }
  }
}