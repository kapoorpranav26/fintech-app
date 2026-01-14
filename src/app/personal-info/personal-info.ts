import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { ProfileService } from '../services/profile.service';

@Component({
  selector: 'app-personal-info',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './personal-info.html',
  styleUrls: ['./personal-info.scss']
})
export class PersonalInfo implements OnInit {
  
  private router = inject(Router);
  private userService = inject(UserService);
  private profileService = inject(ProfileService);

  // Sync avatar with the global profile service
  currentAvatar$ = this.profileService.avatar$;

  // Data object bound to inputs
  user = {
    name: '',
    email: '',
    password: '', // New field for password update
    phone: '+91 98765 43210', // Placeholder (not in DB yet)
    address: 'Amritsar, Punjab, India' // Placeholder (not in DB yet)
  };

  isLoading = false;

  ngOnInit() {
    this.loadUserData();
  }

  loadUserData() {
    this.userService.getUserProfile().subscribe({
      next: (data) => {
        this.user.name = data.name;
        this.user.email = data.email;
        // Phone/Address would be assigned here if added to DB schema later
      },
      error: (err: any) => console.error('Failed to load user info', err)
    });
  }

  saveChanges() {
    if (!this.user.name || !this.user.email) {
      alert('Name and Email are required.');
      return;
    }

    this.isLoading = true;

    // Prepare payload
    const payload: any = {
      name: this.user.name,
      email: this.user.email
    };

    // Only send password if the user actually typed something
    if (this.user.password && this.user.password.trim().length >= 6) {
      payload.password = this.user.password;
    }

    this.userService.updateProfile(payload).subscribe({
      next: () => {
        alert('Profile Updated Successfully!');
        
        // Update Local Storage for immediate reflection in other components
        const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        currentUser.name = this.user.name;
        currentUser.email = this.user.email;
        localStorage.setItem('user', JSON.stringify(currentUser));

        this.isLoading = false;
        this.goBack();
      },
      // [FIXED] Explicitly typed 'err' as 'any' to satisfy strict mode
      error: (err: any) => {
        console.error(err);
        this.isLoading = false;
        alert(err.error?.msg || 'Update failed. Email might be in use.');
      }
    });
  }

  goBack() {
    this.router.navigate(['/profile']);
  }
}