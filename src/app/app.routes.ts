import { Routes } from '@angular/router';
import { authGuard } from './core/auth-guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadComponent: () =>
      import('./features/auth/login/login')
        .then(m => m.LoginComponent)
  },
  {
    path: 'setup/property',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/setup/add-property/add-property')
        .then(m => m.AddPropertyComponent)
  },
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/home/home/home')
        .then(m => m.Home)
  },
  {
  path: 'package/:id',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/home/package-detail/package-detail')
      .then(m => m.PackageDetail)
},
  {
    path: 'cart',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/cart/cart/cart')
        .then(m => m.Cart)
  },
  {
    path: 'booking/slots',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/booking/slots/slots')
        .then(m => m.Slots)
  },
  {
    path: 'booking/confirm',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/booking/confirm/confirm')
        .then(m => m.Confirm)
  },
  {
    path: 'bookings',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/bookings/bookings/bookings')
        .then(m => m.Bookings)
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/profile/profile/profile')
        .then(m => m.Profile)
  },
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'auth'
  }
];