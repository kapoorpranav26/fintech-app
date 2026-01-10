import { Component } from '@angular/core';

@Component({
  selector: 'app-help-center',
  templateUrl: './help-center.html',
  styleUrls: ['./help-center.scss']
})
export class HelpCenterComponent {
  
  // Example FAQ Data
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
    }
  ];

  toggleFaq(index: number) {
    // Toggle the clicked one
    this.faqs[index].isOpen = !this.faqs[index].isOpen;
    
    // Optional: Close others when one is opened (Accordion effect)
    // this.faqs.forEach((faq, i) => {
    //   if (i !== index) faq.isOpen = false;
    // });
  }
}