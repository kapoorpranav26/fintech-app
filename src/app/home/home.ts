import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { RouterLink } from '@angular/router'; // 1. Import RouterLink
import { ProfileService } from '../services/profile.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], // 2. Add RouterLink to imports
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {

  private profileService = inject(ProfileService);
  
  // Observable for the profile image
  currentAvatar$ = this.profileService.avatar$;

  // 3. Dynamic Month Logic (Get current month name)
  currentMonth = new Date().toLocaleString('en-US', { month: 'long' });

  balance = 41379.00;
  isBalanceHidden = false;

  toggleBalance() {
    this.isBalanceHidden = !this.isBalanceHidden;
  }
  
  // Variables to control the Pop-ups (Modals)
  activeModal: 'transfer' | 'withdraw' | 'topup' | null = null;
  transactionAmount: number | null = null;

  transactions = [
    { name: 'Youtube', desc: 'Subscription', amount: -15.00, icon: 'ph-youtube-logo', color: '#FF0000', bg: '#FFEBEE' },
    { name: 'Stripe', desc: 'Salary', amount: 3000.00, icon: 'ph-stripe-logo', color: '#6772E5', bg: '#F3F5FC' },
    { name: 'Google Play', desc: 'Book Purchase', amount: -139.00, icon: 'ph-google-play-logo', color: '#0F9D58', bg: '#E8F5E9' },
  ];

  // Open the specific modal
  openModal(type: 'transfer' | 'withdraw' | 'topup') {
    this.activeModal = type;
    this.transactionAmount = null; // Reset input
  }

  // Close the modal
  closeModal() {
    this.activeModal = null;
  }

  // Perform the Action
  confirmTransaction() {
    if (!this.transactionAmount || this.transactionAmount <= 0) return;

    if (this.activeModal === 'topup') {
      this.balance += this.transactionAmount; // Add money
      
      // Add to history
      this.transactions.unshift({
        name: 'Top Up', desc: 'Wallet Deposit', amount: this.transactionAmount, icon: 'ph-wallet', color: '#2D1B69', bg: '#F2EFFF'
      });

    } else {
      // Check if they have enough money
      if (this.transactionAmount > this.balance) {
        alert('Insufficient funds!');
        return;
      }
      this.balance -= this.transactionAmount; // Deduct money
      
      // Add to history
      this.transactions.unshift({
        name: this.activeModal === 'transfer' ? 'Transfer' : 'Withdraw',
        desc: 'Completed',
        amount: -this.transactionAmount,
        icon: this.activeModal === 'transfer' ? 'ph-paper-plane-right' : 'ph-bank',
        color: '#1A1A1A',
        bg: '#F5F5F7'
      });
    }

    this.closeModal();
  }

  showNotifications = false;

  // Dummy Notification Data
  notifications = [
    { title: 'Payment Received', desc: 'Received $500 from John', time: '2 min ago', icon: 'ph-check-circle', color: '#22C55E' },
    { title: 'New Feature', desc: 'Check out the new stats page', time: '1 hr ago', icon: 'ph-star', color: '#6F4CFF' },
    { title: 'Security Alert', desc: 'New login from iPhone 13', time: '5 hrs ago', icon: 'ph-warning', color: '#FF3B30' }
  ];

  // Toggle the dropdown
  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
  }

  // Clear notifications
  clearNotifications() {
    this.notifications = [];
    this.showNotifications = false;
  }
}