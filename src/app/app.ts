import { Component, OnInit } from '@angular/core'; // Added OnInit
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router'; // Added NavigationEnd
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive], 
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit {
  
  // This variable controls visibility
  showNav: boolean = true;

  // Define which routes should NOT show the navbar
  private hiddenRoutes = ['/login', '/signup', '/forgot-password', '/'];

  constructor(private router: Router) {}

  ngOnInit() {
    // Listen for every route change
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      
      const currentUrl = event.urlAfterRedirects || event.url;
      
      // Check if the current URL matches any of the hidden routes
      // We use .some() and .includes() to handle things like query params if they exist
      const shouldHide = this.hiddenRoutes.some(route => {
        // Strict check for root path '/', loose check for others
        return route === '/' ? currentUrl === '/' : currentUrl.includes(route);
      });

      this.showNav = !shouldHide;
    });
  }
}