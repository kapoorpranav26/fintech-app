import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  // A clean, valid Base64 SVG for a gray user icon
  private readonly defaultAvatar = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI0NDQ0NDQyI+PHBhdGggZD0iTTEyIDEyYzIuMjEgMCA0LTEuNzkgNC00cy0xLjc5LTQtNC00LTQgMS43OS00IDQgMS43OSA0IDQgNHptMCAyYy0yLjY3IDAtOCAxLjM0LTggNHYyaDE2di0yYzAtMi42Ni01LjMzLTQtOC00eiIvPjwvc3ZnPg==';

  // Initialize with the default placeholder
  private avatarSubject = new BehaviorSubject<string>(this.defaultAvatar);
  
  // Expose as observable for components to consume
  avatar$ = this.avatarSubject.asObservable();

  constructor() { }

  /**
   * Called by Home/Profile components when data arrives from the Database.
   * If the DB sends a valid string, we use it. Otherwise, we show the default.
   */
  setAvatar(dbAvatar: string | null | undefined) {
    if (dbAvatar && dbAvatar.trim() !== '') {
      this.avatarSubject.next(dbAvatar);
    } else {
      this.avatarSubject.next(this.defaultAvatar);
    }
  }
  
  /**
   * Called immediately after a user uploads a new photo to update the UI
   * without waiting for a page refresh.
   */
  updateLocalAvatar(newAvatar: string) {
      this.avatarSubject.next(newAvatar);
  }
}