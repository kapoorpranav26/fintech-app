import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Router } from '@angular/router'; 
import { ThemeService } from '../theme'; 
// 1. Import the ProfileService
import { ProfileService } from '../services/profile.service'; 

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent implements OnInit {
  
  // Dependencies
  private router = inject(Router);
  private themeService = inject(ThemeService);
  private profileService = inject(ProfileService); // Inject the new service

  isDarkMode = false;

  // 2. Create an Observable for the image source
  currentAvatar$ = this.profileService.avatar$;

  user = {
    name: 'Pranav Kapoor',
    email: 'pranav85kapoor@gmail.com'
    // removed 'avatar' from here since we use the service now
  };

  menuItems = [
    { title: 'Personal Info', icon: 'ph-user', color: '#6F4CFF', bg: '#F2EFFF', route: '/personal-info' },
    { title: 'My Cards', icon: 'ph-credit-card', color: '#FF0000', bg: '#FFF0F0', route: '/card' },
    { title: 'Settings', icon: 'ph-gear', color: '#0F9D58', bg: '#E8F5E9', route: '/settings' },
    { title: 'Help Center', icon: 'ph-question', color: '#F79E1B', bg: '#FFF8E1', route: '/help-center' }
  ];

  ngOnInit() {
    this.themeService.isDarkMode$.subscribe(isDark => {
      this.isDarkMode = isDark;
    });
  }

  /* --- FILE UPLOAD LOGIC --- */
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files[0]) {
      const file = input.files[0];

      // Validation: ensure it's an image
      if (!file.type.match('image.*')) {
        alert('Please select a valid image file (PNG, JPG).');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        const result = e.target?.result as string;
        // Save to service
        this.profileService.updateAvatar(result);
      };

      reader.readAsDataURL(file);
    }
  }
  /* ------------------------- */

  navigate(path: string) {
    this.router.navigate([path]);
  }

  toggleTheme() {
    this.themeService.toggleTheme(!this.isDarkMode);
  }

  logout() {
    this.router.navigate(['/login']);
  }
}