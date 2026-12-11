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
    path: 'booking/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/bookings/booking-detail/booking-detail')
        .then(m => m.BookingDetailComponent)
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/profile/profile/profile')
        .then(m => m.Profile)
  },
  {
    path: 'about',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/about/about/about')
        .then(m => m.AboutComponent)
  },
  {
  path: 'properties',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/properties/properties/properties')
      .then(m => m.PropertiesComponent)
},
{
  path: 'service/:id',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/home/service-detail/service-detail')
      .then(m => m.ServiceDetail)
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