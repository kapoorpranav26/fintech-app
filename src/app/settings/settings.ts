import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common'; // To go back

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrls: ['./settings.scss']
})
export class Settings {

  constructor(private location: Location) {}

  // --- APP PREFERENCES ---
  selectedCurrency = 'USD';
  currencies = ['USD', 'EUR', 'INR', 'GBP', 'JPY'];

  selectedLanguage = 'English';
  languages = ['English', 'Spanish', 'French', 'German'];

  activeDropdown: string | null = null;


  toggleDropdown(type: string, event: Event) {
    event.stopPropagation(); // Stop click from closing immediately
    if (this.activeDropdown === type) {
      this.activeDropdown = null; // Close if already open
    } else {
      this.activeDropdown = type; // Open the clicked one
    }
  }

  selectOption(type: 'currency' | 'language', value: string) {
    if (type === 'currency') {
      this.selectedCurrency = value;
    } else {
      this.selectedLanguage = value;
    }
    this.activeDropdown = null; // Close menu
    this.savePreference();
  }
  // --- CLOSE DROPDOWNS WHEN CLICKING OUTSIDE ---
  // (Optional: You can add a click listener on the main div in HTML)
  closeAllDropdowns() {
    this.activeDropdown = null;
  }

  // --- TOGGLES ---
  settings = [
    { id: 'notif', label: 'Push Notifications', icon: 'ph-bell', active: true },
    { id: 'email', label: 'Email Alerts', icon: 'ph-envelope-simple', active: false },
    { id: 'bio', label: 'Biometric Login', icon: 'ph-fingerprint', active: true },
  ];

  // --- ACTIONS ---
  goBack() {
    this.location.back();
  }

  savePreference() {
    // In a real app, you would save this to the backend
    console.log('Saved Currency:', this.selectedCurrency);
    console.log('Saved Language:', this.selectedLanguage);
  }

  deleteAccount() {
    if(confirm('Are you sure? This action cannot be undone.')) {
      alert('Account deletion request sent.');
    }
  }
}