import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive], 
  templateUrl: './app.html',      // <--- CHANGED to match your file
  styleUrls: ['./app.scss']       // <--- CHANGED to match your file
})
export class AppComponent {
  constructor(public router: Router) {} // Inject Router publically

  // Helper function to check if we should show the nav
  showNavBar(): boolean {
    return this.router.url !== '/login' && this.router.url !== '/' && this.router.url !== '/forgot-password' && this.router.url !== '/signup' ;
  }
  // isDarkMode = true;
}