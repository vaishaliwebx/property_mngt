import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PropertyService } from '../../../core/property';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile {

  private router = inject(Router);
  private propertyService = inject(PropertyService);

  user = {
    name: 'Vaish',
    email: 'vaish@example.com',
    phone: '+91 98765 43210',
    joined: 'June 2026'
  };

  properties = this.propertyService.getProperties();

  goToHome() {
    this.router.navigateByUrl('/home');
  }

  goToBookings() {
    this.router.navigateByUrl('/bookings');
  }

  logout() {
    this.router.navigateByUrl('/auth');
  }
}