import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Needed for inputs

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './card.html',
  styleUrls: ['./card.scss']
})
export class CardComponent {

  settings = [
    { label: 'Contactless Payment', icon: 'ph-wifi-high', active: true },
    { label: 'Online Payments', icon: 'ph-globe', active: true },
    { label: 'ATM Withdrawals', icon: 'ph-money', active: false }
  ];
  
  isFrozen = false;
  
  // MODAL CONTROLS
  activeModal: 'add' | 'pin' | 'limits' | null = null;
  
  // Data for the forms
  newCard = { holder: '', number: '', expiry: '' };
  pinData = { current: '', new: '' };
  limitValue = 2000; // Default limit

  toggleFreeze() {
    this.isFrozen = !this.isFrozen;
  }

  openModal(type: 'add' | 'pin' | 'limits') {
    this.activeModal = type;
  }

  closeModal() {
    this.activeModal = null;
  }

  saveChanges() {
    if (this.activeModal === 'add') {
      alert(`Card ending in ${this.newCard.number.slice(-4)} added!`);
    } else if (this.activeModal === 'pin') {
      alert('PIN successfully changed!');
    } else if (this.activeModal === 'limits') {
      alert(`Daily limit set to $${this.limitValue}`);
    }
    this.closeModal();
  }
}