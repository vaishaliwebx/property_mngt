import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/cart';
import { PropertyService } from '../../../core/property';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class Cart {

  private router = inject(Router);
  private cartService = inject(CartService);
  private propertyService = inject(PropertyService);

  cart$ = this.cartService.cart$;
  properties = this.propertyService.getProperties();
  selectedProperty: any = null;

  getTotal(): number {
    return this.cartService.getTotal();
  }

  removeItem(id: number) {
    this.cartService.removeItem(id);
  }

  selectProperty(property: any) {
    this.selectedProperty = property;
  }

  goBack() {
    this.router.navigateByUrl('/home');
  }

  proceedToBooking() {
    if (this.selectedProperty) {
      this.router.navigateByUrl('/booking/slots');
    }
  }
}