import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private readonly STORAGE_KEY = 'user_avatar_image';

  // Default placeholder image if user hasn't uploaded one yet
  // You can replace this with a local asset path like '/assets/default-user.png'
  private defaultAvatar = 'https://i.pravatar.cc/300?u=karanaujla';

  // BehaviorSubject holds current value and emits to subscribers
  private avatarSubject = new BehaviorSubject<string>(this.loadInitialAvatar());
  
  // Expose as observable for components to consume
  avatar$ = this.avatarSubject.asObservable();

  constructor() { }

  /**
   * Checks local storage for saved image, returns default if none found.
   */
  private loadInitialAvatar(): string {
    const savedAvatar = localStorage.getItem(this.STORAGE_KEY);
    return savedAvatar ? savedAvatar : this.defaultAvatar;
  }

  /**
   * Receives base64 string, saves to localstorage, and updates subscribers.
   */
  updateAvatar(imageDataUrl: string): void {
    try {
        // WARNING: LocalStorage has size limits (usually around 5MB). 
        // Very large high-res images might fail to save here. 
        // In a real production app, you would upload this to a backend server instead.
      localStorage.setItem(this.STORAGE_KEY, imageDataUrl);
      this.avatarSubject.next(imageDataUrl);
    } catch (e) {
      console.error('Error saving image to local storage. File might be too big.', e);
      alert('Image too large to save locally.');
    }
  }

  // Optional: Method to reset to default
  resetAvatar(): void {
      localStorage.removeItem(this.STORAGE_KEY);
      this.avatarSubject.next(this.defaultAvatar);
  }
}