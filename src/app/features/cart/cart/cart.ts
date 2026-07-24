import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService, CartItem } from '../../../core/cart';
import { PropertyService } from '../../../core/property';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, AsyncPipe, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class Cart {
  private router = inject(Router);
  private cartService = inject(CartService);
  private propertyService = inject(PropertyService);

  cart$ = this.cartService.cart$;
  properties = this.propertyService.getProperties();
  selectedProperty: any = this.properties[0] || null;

  couponCode = '';
  appliedCoupon: { code: string; discount: number; type: 'fixed' | 'percent' } | null = null;
  couponError = '';

  applyCoupon() {
    this.couponError = '';
    const code = this.couponCode.trim().toUpperCase();
    if (code === '#A125' || code === 'A125') {
      this.appliedCoupon = { code: '#A125', discount: 20, type: 'fixed' };
    } else if (code === '#B310' || code === 'B310') {
      this.appliedCoupon = { code: '#B310', discount: 15, type: 'percent' };
    } else {
      this.couponError = 'Invalid coupon code. Try #A125 or #B310.';
    }
  }

  removeCoupon() {
    this.appliedCoupon = null;
    this.couponCode = '';
    this.couponError = '';
  }

  getSubtotal(items: CartItem[]): number {
    return items.reduce((sum, item) => sum + item.price, 0);
  }

  getDiscountAmount(items: CartItem[]): number {
    if (!this.appliedCoupon) return 0;
    const subtotal = this.getSubtotal(items);
    if (this.appliedCoupon.type === 'fixed') {
      return Math.min(this.appliedCoupon.discount, subtotal);
    } else {
      return (subtotal * this.appliedCoupon.discount) / 100;
    }
  }

  getFinalTotal(items: CartItem[]): number {
    const subtotal = this.getSubtotal(items);
    const discount = this.getDiscountAmount(items);
    return Math.max(0, subtotal - discount);
  }

  removeItem(id: number) {
    this.cartService.removeItem(id);
  }

  goBack() {
    this.router.navigateByUrl('/home');
  }

  proceedToBooking() {
    const items = this.cartService.getItems();
    if (items.length === 0) return;
    this.router.navigateByUrl('/booking/slots');
  }

  getInitials(name?: string): string {
    if (!name) return 'HS';
    return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  }
}