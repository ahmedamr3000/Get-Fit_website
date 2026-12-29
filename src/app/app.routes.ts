import { Routes } from '@angular/router';
import { LandingComponent } from './components/landing/landing.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';
import { DeleteAccountComponent } from './components/delete-account/delete-account.component';
import { AdminLoginComponent } from './components/admin/admin-login/admin-login.component';
import { DashboardComponent } from './components/admin/dashboard/dashboard.component';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    component: LandingComponent,
    title: 'GetFit - Unleash Your Peak Physique | AI Fitness',
  },
  {
    path: 'privacy-policy',
    component: PrivacyPolicyComponent,
    title: 'Privacy Policy | GetFit',
  },
  {
    path: 'delete-account',
    component: DeleteAccountComponent,
    title: 'Delete My Account & Data Permanently | GetFit AI',
  },
  // Canonical Admin Routes (aligned with BRD Section 4 & F12)
  {
    path: 'admin/login',
    component: AdminLoginComponent,
    title: 'Admin Terminal Login | GetFit',
  },
  {
    path: 'admin/dashboard',
    component: DashboardComponent,
    canActivate: [adminGuard],
    title: 'Master Control Dashboard | GetFit Admin',
  },
  {
    path: 'admin/dashboard/:tab',
    component: DashboardComponent,
    canActivate: [adminGuard],
    title: 'Master Control Dashboard | GetFit Admin',
  },
  // Backward-compatible legacy admin route redirects
  {
    path: 'ahmedamr/login',
    redirectTo: 'admin/login',
    pathMatch: 'full',
  },
  {
    path: 'ahmedamr/dashboard',
    redirectTo: 'admin/dashboard',
    pathMatch: 'full',
  },
  {
    path: 'ahmedamr/dashboard/:tab',
    redirectTo: 'admin/dashboard/:tab',
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
