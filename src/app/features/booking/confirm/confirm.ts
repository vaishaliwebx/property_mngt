import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/cart';

@Component({
  selector: 'app-confirm',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm.html',
  styleUrl: './confirm.scss'
})
export class Confirm {

  private router = inject(Router);
  private cartService = inject(CartService);

  bookingId = 'PMT' + Math.floor(Math.random() * 100000);
  items = this.cartService.getItems();
  total = this.cartService.getTotal();

  ngOnInit() {
    this.cartService.clearCart();
  }

  goHome() {
    this.router.navigateByUrl('/home');
  }

  goToBookings() {
    this.router.navigateByUrl('/bookings');
  }
}