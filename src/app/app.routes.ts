import { Routes } from '@angular/router';
import { HomeComponent } from './home/home'; 
import { Signup } from './signup/signup';
import { ForgotPassword } from './forgot-password/forgot-password';
import { StatsComponent } from './stats/stats';
import { CardComponent } from './card/card';
import { ScanComponent } from './scan/scan';
import { ProfileComponent } from './profile/profile';
import { LoginComponent } from './login/login';
import { PersonalInfo } from './personal-info/personal-info';
import { Settings } from './settings/settings';
import { HelpCenterComponent } from './help-center/help-center';
import { authGuard } from './guards/auth.guard'; // Import your gatekeeper

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: Signup },
  { path: 'forgot-password', component: ForgotPassword },// Added canActivate to these routes to check for JWT token
  { path: 'home', component: HomeComponent, canActivate: [authGuard] },
  { path: 'stats', component: StatsComponent, canActivate: [authGuard] },
  { path: 'card', component: CardComponent, canActivate: [authGuard] },
  { path: 'scan', component: ScanComponent, canActivate: [authGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: 'personal-info', component: PersonalInfo, canActivate: [authGuard] },
  { path: 'settings', component: Settings, canActivate: [authGuard] },
  { path: 'help-center', component: HelpCenterComponent, canActivate: [authGuard] }
];