import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Important for Standalone components
import { Router } from '@angular/router'; 
import { ThemeService } from '../theme'; // Ensure path is correct

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent implements OnInit {
  
  isDarkMode = false;

  user = {
    name: 'Karan Aujla',
    email: 'karanaujla@gmail.com',
    avatar: 'https://i.pravatar.cc/150?img=11' // Fixed generic image for testing
  };

  menuItems = [
    { title: 'Personal Info', icon: 'ph-user', color: '#6F4CFF', bg: '#F2EFFF', route: '/personal-info' },
    { title: 'My Cards', icon: 'ph-credit-card', color: '#FF0000', bg: '#FFF0F0', route: '/card' },
    { title: 'Settings', icon: 'ph-gear', color: '#0F9D58', bg: '#E8F5E9', route: '/settings' },
    { title: 'Help Center', icon: 'ph-question', color: '#F79E1B', bg: '#FFF8E1', route: '/help-center' }
  ];

  constructor(private router: Router, private themeService: ThemeService) {}

  ngOnInit() {
    // Subscribe to the global theme service
    this.themeService.isDarkMode$.subscribe(isDark => {
      this.isDarkMode = isDark;
    });
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }

  toggleTheme() {
    // We send the NEW state to the service
    this.themeService.toggleTheme(!this.isDarkMode);
  }

  logout() {
    this.router.navigate(['/login']);
  }
}