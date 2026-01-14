import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './card.html',
  styleUrls: ['./card.scss']
})
export class CardComponent implements OnInit {
  
  private userService = inject(UserService);
  private cdr = inject(ChangeDetectorRef);

  realUserName = 'Loading...';

  // List of available banks
  banks = ['HDFC Bank', 'SBI Card', 'ICICI Bank', 'Axis Bank', 'Kotak Bank', 'Neo Bank', 'Chase', 'Amex'];

  private defaultSettings = [
    { label: 'Contactless Payment', icon: 'ph-wifi-high', active: true },
    { label: 'Online Payments', icon: 'ph-globe', active: true },
    { label: 'ATM Withdrawals', icon: 'ph-money', active: false }
  ];

  cards: any[] = [];
  activeIndex = 0;
  
  activeModal: 'add' | 'pin' | 'limits' | null = null;
  
  // Updated model to include 'bank'
  newCard = { holder: '', number: '', expiry: '', bank: '' };
  pinData = { current: '', new: '' };
  limitValue = 2000;

  ngOnInit() {
    this.loadUserData();
  }

  loadUserData() {
    this.userService.getUserProfile().subscribe({
      next: (data) => {
        this.realUserName = data.name || 'Card Holder';
        this.initializeCards();
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error('Failed to load user', err);
        this.realUserName = 'Card Holder';
        this.initializeCards();
        this.cdr.detectChanges();
      }
    });
  }

  initializeCards() {
    const savedCards = localStorage.getItem('user_cards');

    if (savedCards) {
      this.cards = JSON.parse(savedCards);
      
      this.cards.forEach(c => {
        c.holder = this.realUserName; 
        if (!c.settings) c.settings = JSON.parse(JSON.stringify(this.defaultSettings));
        if (c.isFrozen === undefined) c.isFrozen = false;
      });
      this.saveToStorage();
      
    } else {
      this.cards = [{ 
        holder: this.realUserName, 
        number: '4592 **** **** 1234', 
        expiry: '12/28', 
        bank: 'HDFC Bank', 
        bg: 'linear-gradient(135deg, #2D1B69 0%, #6F4CFF 100%)',
        isFrozen: false,
        limit: 5000,
        settings: JSON.parse(JSON.stringify(this.defaultSettings))
      }];
    }
  }

  get currentCard() {
    return this.cards[this.activeIndex] || { 
      holder: '', number: '', expiry: '', bank: '', bg: '#ccc', isFrozen: false, settings: [] 
    };
  }

  saveToStorage() {
    localStorage.setItem('user_cards', JSON.stringify(this.cards));
  }

  nextCard() {
    this.activeIndex = (this.activeIndex < this.cards.length - 1) ? this.activeIndex + 1 : 0;
  }

  prevCard() {
    this.activeIndex = (this.activeIndex > 0) ? this.activeIndex - 1 : this.cards.length - 1;
  }

  toggleFreeze() {
    this.currentCard.isFrozen = !this.currentCard.isFrozen;
    this.saveToStorage();
  }

  toggleSetting(setting: any) {
    if (this.currentCard.isFrozen) {
      alert('Unfreeze card to change settings.');
      return;
    }
    setting.active = !setting.active;
    this.saveToStorage();
  }

  removeCurrentCard() {
    if (this.cards.length <= 1) {
      alert("You need at least one card!");
      return;
    }
    if (confirm("Delete this card?")) {
      this.cards.splice(this.activeIndex, 1);
      if (this.activeIndex >= this.cards.length) {
        this.activeIndex = this.cards.length - 1;
      }
      this.saveToStorage();
    }
  }

  openModal(type: 'add' | 'pin' | 'limits') {
    if (type !== 'add' && this.currentCard.isFrozen) {
      alert('This card is frozen. Unfreeze it to make changes.');
      return;
    }

    this.activeModal = type;

    if (type === 'add') {
      this.newCard.holder = this.realUserName;
      // Set default bank selection
      this.newCard.bank = this.banks[0]; 
    } else if (type === 'limits') {
      this.limitValue = this.currentCard.limit || 2000; 
    }
  }

  closeModal() {
    this.activeModal = null;
    this.newCard = { holder: '', number: '', expiry: '', bank: '' };
    this.pinData = { current: '', new: '' };
  }

  saveChanges() {
    if (this.activeModal === 'add') {
      this.addNewCard();
    } else if (this.activeModal === 'pin') {
      if (this.pinData.new.length === 4) {
        alert('PIN changed successfully!');
        this.closeModal();
      } else {
        alert('PIN must be 4 digits');
      }
    } else if (this.activeModal === 'limits') {
      this.currentCard.limit = this.limitValue;
      this.saveToStorage();
      alert(`Daily limit updated to $${this.limitValue}`);
      this.closeModal();
    }
  }

  addNewCard() {
    if (!this.newCard.number || !this.newCard.expiry) {
      alert('Please fill in Card Number and Expiry');
      return;
    }

    this.cards.push({
      holder: this.newCard.holder || this.realUserName,
      number: this.newCard.number,
      expiry: this.newCard.expiry,
      bank: this.newCard.bank, // 🔥 Use the selected bank here
      bg: this.getRandomColor(),
      isFrozen: false,
      limit: 2000,
      settings: JSON.parse(JSON.stringify(this.defaultSettings))
    });

    this.activeIndex = this.cards.length - 1; 
    this.saveToStorage();
    this.closeModal();
  }

  getRandomColor() {
    const colors = [
      'linear-gradient(135deg, #0F9D58 0%, #2ECC71 100%)',
      'linear-gradient(135deg, #EA4335 0%, #FF5252 100%)',
      'linear-gradient(135deg, #1A1A1A 0%, #444444 100%)',
      'linear-gradient(135deg, #F79E1B 0%, #FFD04F 100%)',
      'linear-gradient(135deg, #6F4CFF 0%, #8B6DFF 100%)' 
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }
}