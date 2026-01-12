import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router'; // 1. Import this
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule], // 2. Add RouterLink here
  templateUrl: './forgot-password.html',
  styleUrls: ['./forgot-password.scss']
})
export class ForgotPassword {
  // Your existing logic here
  // Dependencies
  private fb = inject(FormBuilder);
  // private authService = inject(AuthService); // Uncomment when ready

  // State variables for UI feedback
  isLoading = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  // The Form Definition
  forgotPasswordForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  // Getter for easy access in HTML to show validation errors
  get email() {
    return this.forgotPasswordForm.get('email');
  }

  onSubmit() {
    // 1. Stop if form is invalid
    if (this.forgotPasswordForm.invalid) {
      this.forgotPasswordForm.markAllAsTouched(); // Triggers UI error messages
      return;
    }

    // 2. Reset UI states
    this.isLoading = true;
    this.errorMessage = null;
    this.successMessage = null;

    const emailVal = this.forgotPasswordForm.value.email;

    // 3. Simulate API Call (Replace this with actual service call)
    console.log('Requesting password reset for:', emailVal);

    // MOCK LOGIC: Remove this setTimeout and use your actual service
    setTimeout(() => {
      this.isLoading = false;
      // Simulate Success
      this.successMessage = 'If an account exists for ' + emailVal + ', a reset link has been sent.';
      this.forgotPasswordForm.reset();
      
      // Simulate Error (Uncomment to test)
      // this.errorMessage = 'Something went wrong. Please try again later.';
    }, 2000);

    /* REAL LOGIC EXAMPLE:
    this.authService.requestPasswordReset(emailVal).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Reset link sent! Check your inbox.';
        this.forgotPasswordForm.reset();
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error.message || 'Failed to send link.';
      }
    });
    */
  }
}