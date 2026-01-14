import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProfileService } from '../services/profile.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent implements OnInit {
  private profileService = inject(ProfileService);
  private userService = inject(UserService);
  private cdr = inject(ChangeDetectorRef);

  currentAvatar$ = this.profileService.avatar$;
  currentMonth = new Date().toLocaleString('en-US', { month: 'long' });

  balance = 0;
  isBalanceHidden = false;
  userName = 'User';
  transactions: any[] = [];

  // Notifications State
  notifications: any[] = [];
  showNotifications = false;
  hasUnread = false;

  activeModal: 'transfer' | 'withdraw' | 'topup' | null = null;
  transactionAmount: number | null = null;

  ngOnInit() {
    this.loadUserData();
  }

  loadUserData() {
    this.userService.getUserProfile().subscribe({
      next: (data) => {
        this.balance = Number(data.balance);
        this.transactions = data.transactions || [];
        this.userName = data.name || 'User';
        this.profileService.setAvatar(data.avatar);

        // Load notifications after user data
        this.loadNotifications();

        this.cdr.detectChanges();
      },
      error: (err) => console.error('Could not load user data', err)
    });
  }

  loadNotifications() {
    this.userService.getNotifications().subscribe({
      next: (data) => {
        this.notifications = data;
        // Logic: if we have items, assume they are unread for now (or use isRead field)
        this.hasUnread = this.notifications.some(n => !n.isRead);
      }
    });
  }

  toggleBalance() {
    this.isBalanceHidden = !this.isBalanceHidden;
  }

  openModal(type: 'transfer' | 'withdraw' | 'topup') {
    this.activeModal = type;
    this.transactionAmount = null;
  }

  closeModal() {
    this.activeModal = null;
    this.transactionAmount = null;
  }

  confirmTransaction() {
    if (!this.activeModal) return;
    if (!this.transactionAmount || this.transactionAmount <= 0) return;

    const amountValue = this.activeModal === 'topup' ? this.transactionAmount : -this.transactionAmount;

    if (amountValue < 0 && Math.abs(amountValue) > this.balance) {
        alert('Insufficient funds!');
        return;
    }

    const payload = {
      name: this.activeModal === 'topup' ? 'Top Up' : (this.activeModal === 'transfer' ? 'Transfer' : 'Withdraw'),
      desc: 'Completed',
      amount: amountValue,
      icon: this.activeModal === 'topup' ? 'ph-wallet' : (this.activeModal === 'transfer' ? 'ph-paper-plane-right' : 'ph-bank'),
      color: '#1A1A1A',
      bg: '#F5F5F7'
    };

    this.userService.postTransaction(payload).subscribe({
      next: (updatedUser) => {
        this.balance = Number(updatedUser.balance);
        this.transactions = updatedUser.transactions || [];
        this.closeModal();
        // this.loadUserData();

        // Refresh notifications because the backend just created one!
        this.loadNotifications();

        this.cdr.detectChanges();
      },
      error: (err) => alert(err.error?.msg || 'Transaction failed')
    });
  }

  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
  }

  clearNotifications() {
    this.userService.clearNotifications().subscribe(() => {
        this.notifications = [];
        this.hasUnread = false;
        this.showNotifications = false;
    });
  }

  // Helper to calculate "2 mins ago", etc.
  getTimeAgo(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hr ago`;
    return '1 day ago';
  }
}
