import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; // Import CommonModule for directives like ngIf/ngFor

@Component({
  selector: 'app-personal-info',
  standalone: true, // Assuming standalone based on your imports: []
  imports: [CommonModule], 
  templateUrl: './personal-info.html',
  styleUrl: './personal-info.scss',
})
export class PersonalInfo {
  
  // Data object to bind in HTML
  user = {
    fullName: 'Pranav Kapoor',
    email: 'pranav85kapoor@gmail.com',
    phone: '+91 12345 67890',
    address: '94, Bhullar Avenue, Fatehgarh Churian Road, Amritsar, Punjab',
    avatar: 'https://yt3.googleusercontent.com/Da4zbrS4XLxzb3xVNT14aKr22aBg1blJCuCBppbYglO_uDmElYopgoDk7XV6UWNxthI96XOYrw=s900-c-k-c0x00ffffff-no-rj' // Placeholder image
  };

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/profile']);
  }
}