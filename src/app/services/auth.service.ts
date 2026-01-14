import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  
  // This matches your Node.js backend URL
  private apiUrl = 'http://localhost:5000/api/auth';

  // Register a new user
  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  // Login and save the JWT token
  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((res: any) => {
        if (res.token) {
          // Store token for the Auth Guard to check
          localStorage.setItem('token', res.token);
          // Store basic user info for the UI
          localStorage.setItem('user', JSON.stringify(res.user));
        }
      })
    );
  }

  // Used by authGuard to protect routes
  isLoggedIn(): boolean {
    // Returns true if token exists in browser storage
    return !!localStorage.getItem('token');
  }

  // Helper to get the stored token
  getToken() {
    return localStorage.getItem('token');
  }

  // Logout and clear session
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}