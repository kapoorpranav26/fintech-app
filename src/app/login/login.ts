import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; // <--- Import Router Service AND RouterLink

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    RouterLink // <--- Keep this so your HTML buttons work
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  // FIX: Inject 'Router' (Service), NOT 'RouterLink'
  constructor(private router: Router) {}

  onLogin() {
    // Simple mock validation
    if (this.email && this.password) {
      this.router.navigate(['/home']); // Now this will work!
    } else {
      this.errorMessage = 'Please enter your email and password';
    }
  }
}