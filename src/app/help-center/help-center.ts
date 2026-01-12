import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Needed for the search input binding

@Component({
  selector: 'app-help-center',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './help-center.html',
  styleUrls: ['./help-center.scss']
})
export class HelpCenterComponent {
  
  // Search variable bound to the input
  searchText = '';

  // The full list of questions
  faqs = [
    {
      question: 'How do I top up my card?',
      answer: 'You can top up by going to the Home screen and tapping "Add Money". We support bank transfer and debit cards.',
      isOpen: false
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes, we use 256-bit encryption and never share your personal data with third parties without your consent.',
      isOpen: false
    },
    {
      question: 'How do I change my PIN?',
      answer: 'Go to the "Card" tab, select your card, and tap "Security Settings" to reset your PIN instantly.',
      isOpen: false
    },
    {
      question: 'Can I use this abroad?',
      answer: 'Absolutely. Your card works worldwide anywhere Mastercard/Visa is accepted with low FX fees.',
      isOpen: false
    },
    {
      question: 'How do I contact support?',
      answer: 'You can use the Live Chat button below or email us at support@financeapp.com. We are available 24/7.',
      isOpen: false
    }
  ];

  // Dynamic filter based on search text
  get filteredFaqs() {
    if (!this.searchText) {
      return this.faqs;
    }
    const term = this.searchText.toLowerCase();
    return this.faqs.filter(faq => 
      faq.question.toLowerCase().includes(term) || 
      faq.answer.toLowerCase().includes(term)
    );
  }

  toggleFaq(faqToToggle: any) {
    // Toggle the clicked one
    faqToToggle.isOpen = !faqToToggle.isOpen;
    
    // Optional: Close all others to keep it clean (Accordion style)
    this.faqs.forEach(faq => {
      if (faq !== faqToToggle) faq.isOpen = false;
    });
  }
}