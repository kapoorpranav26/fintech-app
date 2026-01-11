import { Routes } from '@angular/router';
import { HomeComponent } from './home/home'; // Make sure imports match your filenames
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

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent},
  { path: 'signup', component: Signup },
  { path: 'forgot-password', component: ForgotPassword },
  { path: 'home', component: HomeComponent },
  { path: 'stats', component: StatsComponent },
  { path: 'card', component: CardComponent },
  { path: 'scan', component: ScanComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'personal-info', component: PersonalInfo },
  { path: 'settings', component: Settings},
  { path: 'help-center', component: HelpCenterComponent}
];