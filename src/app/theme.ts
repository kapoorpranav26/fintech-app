import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  
  // 1. Holds the current state (default is false/Light)
  private darkMode = new BehaviorSubject<boolean>(false);
  
  // 2. Components subscribe to this to know when it changes
  isDarkMode$ = this.darkMode.asObservable();

  constructor() {
    // 3. On load, check if the user previously saved a preference
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
      this.setDark(true);
    }
  }

  toggleTheme(isDark: boolean) {
    this.setDark(isDark);
  }

  private setDark(isDark: boolean) {
    // Update the state
    this.darkMode.next(isDark);

    // Update the Body Class (Global CSS)
    if (isDark) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  }
}