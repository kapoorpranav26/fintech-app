import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ZXingScannerModule } from '@zxing/ngx-scanner'; // Camera Lib

@Component({
  selector: 'app-scan',
  standalone: true,
  imports: [CommonModule, RouterLink, ZXingScannerModule],
  template: `
    <div class="scan-page">
      <header>
        <button routerLink="/home" class="close-btn"><i class="ph ph-x"></i></button>
        <h3>Scan QR Code</h3>
      </header>

      <div class="camera-box">
         <zxing-scanner (scanSuccess)="onScan($event)"></zxing-scanner>
         <div class="overlay-frame"></div>
      </div>

      <p>Align QR code within the frame to pay</p>
    </div>
  `,
  styles: [`
    .scan-page { height: 100vh; background: black; color: white; display: flex; flex-direction: column; align-items: center; padding-top: 40px; }
    header { width: 100%; display: flex; align-items: center; justify-content: center; position: relative; margin-bottom: 40px; }
    .close-btn { position: absolute; left: 20px; background: rgba(255,255,255,0.2); border: none; color: white; width: 40px; height: 40px; border-radius: 50%; font-size: 20px; }
    .camera-box { width: 300px; height: 300px; border-radius: 30px; overflow: hidden; position: relative; border: 2px solid #6F4CFF; }
    p { margin-top: 20px; opacity: 0.7; font-size: 14px; }
  `]
})
export class ScanComponent {
  onScan(resultString: string) {
    alert('Scanned: ' + resultString);
    // Here you would navigate to a "Pay" screen
  }
}