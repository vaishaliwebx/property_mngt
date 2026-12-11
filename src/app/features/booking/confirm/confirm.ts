import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-confirm',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm.html',
  styleUrl: './confirm.scss'
})
export class Confirm {

  private router = inject(Router);

  bookingId = 'PMT' + Math.floor(Math.random() * 100000);
  items: any[] = [];
  total = 0;

  goHome() {
    this.router.navigateByUrl('/home');
  }

  goToBookings() {
    this.router.navigateByUrl('/bookings');
  }
}