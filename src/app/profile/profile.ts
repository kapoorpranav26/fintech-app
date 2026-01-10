import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // Import Router

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent {
  
  isDarkMode = false;

  user = {
    name: 'Karan Aujla',
    email: 'karanaujla@gmail.com',
    avatar: 'https://i.scdn.co/image/ab676161000051748a4c60d0eebe893f72e42979'
  };

  // Added 'route' property to each item
  menuItems = [
    { title: 'Personal Info', icon: 'ph-user', color: '#6F4CFF', bg: '#F2EFFF', route: '/personal-info' },
    { title: 'My Cards', icon: 'ph-credit-card', color: '#FF0000', bg: '#FFF0F0', route: '/card' },
    { title: 'Settings', icon: 'ph-gear', color: '#0F9D58', bg: '#E8F5E9', route: '/settings' },
    { title: 'Help Center', icon: 'ph-question', color: '#F79E1B', bg: '#FFF8E1', route: '/help-center' }
  ];

  constructor(private router: Router) {}

  // Navigate when a menu item is clicked
  navigate(path: string) {
    this.router.navigate([path]);
  }

  // Toggle Dark Mode
  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.body.classList.add('dark-theme'); // Adds class to the whole body
    } else {
      document.body.classList.remove('dark-theme');
    }
  }

  // Logout Logic
  logout() {
    // In a real app, you would clear user tokens here
    this.router.navigate(['/login']);
  }
}