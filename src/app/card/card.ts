import { Component, OnInit } from '@angular/core'; // <--- Import OnInit
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './card.html',
  styleUrls: ['./card.scss']
})
export class CardComponent implements OnInit {

  // 1. Initial Default Card (Used if nothing is saved)
  cards = [
    { 
      holder: 'Pranav Kapoor', 
      number: '4592 •••• •••• 1234', 
      expiry: '12/28', 
      bank: 'HDFC Bank', 
      bg: 'linear-gradient(135deg, #2D1B69 0%, #6F4CFF 100%)' 
    }
  ];

  activeIndex = 0;

  // --- LIFECYCLE HOOK: Loads cards when page opens ---
  ngOnInit() {
    const savedCards = localStorage.getItem('user_cards');
    if (savedCards) {
      this.cards = JSON.parse(savedCards);
    }
  }

  get currentCard() {
    return this.cards[this.activeIndex];
  }

  // --- HELPER: Saves current list to browser memory ---
  saveToStorage() {
    localStorage.setItem('user_cards', JSON.stringify(this.cards));
  }

  // --- NAVIGATION ---
  nextCard() {
    this.activeIndex = (this.activeIndex < this.cards.length - 1) ? this.activeIndex + 1 : 0;
  }

  prevCard() {
    this.activeIndex = (this.activeIndex > 0) ? this.activeIndex - 1 : this.cards.length - 1;
  }

  // --- REMOVE CARD LOGIC ---
  removeCurrentCard() {
    // Prevent removing the last card (optional, but good UX)
    if (this.cards.length <= 1) {
      alert("You only have one card at present!");
      return;
    }

    if (confirm("Are you sure you want to delete this card?")) {
      // Remove card at current index
      this.cards.splice(this.activeIndex, 1);
      
      // Adjust index if we deleted the last item
      if (this.activeIndex >= this.cards.length) {
        this.activeIndex = this.cards.length - 1;
      }

      this.saveToStorage(); // <--- Save the new list
    }
  }

  // --- MODAL & SETTINGS DATA ---
  settings = [
    { label: 'Contactless Payment', icon: 'ph-wifi-high', active: true },
    { label: 'Online Payments', icon: 'ph-globe', active: true },
    { label: 'ATM Withdrawals', icon: 'ph-money', active: false }
  ];
  
  isFrozen = false;
  activeModal: string | null = null; 
  newCard = { holder: '', number: '', expiry: '' };
  pinData = { current: '', new: '' };
  limitValue = 2000;

  // --- ACTIONS ---
  toggleFreeze() {
    this.isFrozen = !this.isFrozen;
  }

  openModal(type: 'add' | 'pin' | 'limits') {
    this.activeModal = type;
  }

  closeModal() {
    this.activeModal = null;
    this.newCard = { holder: '', number: '', expiry: '' };
    this.pinData = { current: '', new: '' };
  }

  saveChanges() {
    if (this.activeModal === 'add') {
      this.addNewCard();
    } else if (this.activeModal === 'pin') {
      alert('PIN successfully changed!');
      this.closeModal();
    } else if (this.activeModal === 'limits') {
      alert(`Daily limit set to $${this.limitValue}`);
      this.closeModal();
    }
  }

  addNewCard() {
    if (!this.newCard.holder || !this.newCard.number) {
      alert('Please fill in Card Holder and Number');
      return;
    }

    this.cards.push({
      holder: this.newCard.holder,
      number: this.newCard.number,
      expiry: this.newCard.expiry || '00/00',
      bank: 'Neo Bank',
      bg: this.getRandomColor()
    });

    this.activeIndex = this.cards.length - 1;
    this.saveToStorage(); // <--- Save the new card
    this.closeModal();
  }

  getRandomColor() {
    const colors = [
      'linear-gradient(135deg, #0F9D58 0%, #2ECC71 100%)', 
      'linear-gradient(135deg, #EA4335 0%, #FF5252 100%)', 
      'linear-gradient(135deg, #1A1A1A 0%, #444444 100%)',
      'linear-gradient(135deg, #F79E1B 0%, #FFD04F 100%)'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }
}