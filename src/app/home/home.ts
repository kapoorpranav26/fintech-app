import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import this for input fields

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule], // Add FormsModule here
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {
  balance = 41379.00;
  isMenuOpen = false;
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

  /* --- NEW NOTIFICATION LOGIC --- */
  isNotificationsOpen = false;
  unreadCount = 2;

  toggleNotifications() {
    this.isNotificationsOpen = !this.isNotificationsOpen;
  }
toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    
    // Optional: Close notification dropdown if it's open
    if (this.isMenuOpen) {
      this.isNotificationsOpen = false; 
    }
  }
  markAllRead() {
    this.unreadCount = 0;
    // Optional: Close menu after clearing
    // this.isNotificationsOpen = false; 
  }
}