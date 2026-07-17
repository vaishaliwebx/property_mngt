import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  duration: string;
  category?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartSubject.asObservable();

  addItem(item: CartItem) {
    const current = this.cartSubject.value;
    const exists = current.find(i => i.id === item.id);
    if (!exists) {
      this.cartSubject.next([...current, item]);
    }
  }

  removeItem(id: number) {
    const current = this.cartSubject.value;
    this.cartSubject.next(current.filter(i => i.id !== id));
  }

  getItems(): CartItem[] {
    return this.cartSubject.value;
  }

  getTotal(): number {
    return this.cartSubject.value.reduce((sum, item) => sum + item.price, 0);
  }

  clearCart() {
    this.cartSubject.next([]);
  }

  isInCart(id: number): boolean {
    return !!this.cartSubject.value.find(i => i.id === id);
  }
}