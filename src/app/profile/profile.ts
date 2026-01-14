import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Router } from '@angular/router'; 
import { ThemeService } from '../theme'; 
import { ProfileService } from '../services/profile.service'; 
import { UserService } from '../services/user.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent implements OnInit {
  
  private router = inject(Router);
  private themeService = inject(ThemeService);
  private profileService = inject(ProfileService);
  private userService = inject(UserService);
  private authService = inject(AuthService);

  isDarkMode = false;
  currentAvatar$ = this.profileService.avatar$;

  user = {
    name: '',
    email: ''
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
    
    // Load basic info from local storage (set during login)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
        this.user = JSON.parse(storedUser);
    }
  }

  /* --- FILE UPLOAD LOGIC --- */
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files[0]) {
      const file = input.files[0];

      // Validation
      if (!file.type.match('image.*')) {
        alert('Please select a valid image file (PNG, JPG).');
        return;
      }
      
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
          alert('File is too large. Max 2MB.');
          return;
      }

      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        const base64String = e.target?.result as string;
        
        // 1. Send to Backend
        this.userService.updateAvatar(base64String).subscribe({
            next: () => {
                // 2. Update Local Service State
                this.profileService.updateLocalAvatar(base64String);
                // Also update local storage user object so it persists on refresh before DB fetch
                const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
                currentUser.avatar = base64String;
                localStorage.setItem('user', JSON.stringify(currentUser));
                alert('Profile photo updated!');
            },
            error: (err) => {
                console.error(err);
                alert('Failed to upload image.');
            }
        });
      };

      reader.readAsDataURL(file);
    }
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }

  toggleTheme() {
    this.themeService.toggleTheme(!this.isDarkMode);
  }

  logout() {
    this.authService.logout();
  }
}