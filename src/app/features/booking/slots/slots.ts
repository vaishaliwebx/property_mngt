import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/cart';

@Component({
  selector: 'app-slots',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './slots.html',
  styleUrl: './slots.scss'
})
export class Slots {

  private router = inject(Router);
  private cartService = inject(CartService);

  today = new Date();

  dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(this.today.getDate() + i);
    return date;
  });

  timeSlots = [
    { id: 1, time: '08:00 AM - 10:00 AM', available: true },
    { id: 2, time: '10:00 AM - 12:00 PM', available: true },
    { id: 3, time: '12:00 PM - 02:00 PM', available: false },
    { id: 4, time: '02:00 PM - 04:00 PM', available: true },
    { id: 5, time: '04:00 PM - 06:00 PM', available: true },
    { id: 6, time: '06:00 PM - 08:00 PM', available: false },
  ];

  technicians = [
    { id: 1, name: 'Ravi Kumar', rating: 4.8, jobs: 120 },
    { id: 2, name: 'Suresh Patel', rating: 4.7, jobs: 98 },
    { id: 3, name: 'Amit Singh', rating: 4.9, jobs: 145 },
  ];

  selectedDate: Date | null = null;
  selectedSlot: any = null;
  assignedTechnician: any = null;

  selectDate(date: Date) {
    this.selectedDate = date;
    this.selectedSlot = null;
    this.assignedTechnician = null;
  }

  selectSlot(slot: any) {
    if (!slot.available) return;
    this.selectedSlot = slot;
    this.assignedTechnician = this.technicians[
      Math.floor(Math.random() * this.technicians.length)
    ];
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }

  getDayName(date: Date): string {
    return date.toLocaleDateString('en-IN', { weekday: 'short' });
  }

  getDateNum(date: Date): string {
    return date.getDate().toString();
  }

  getMonth(date: Date): string {
    return date.toLocaleDateString('en-IN', { month: 'short' });
  }

  goBack() {
    this.router.navigateByUrl('/cart');
  }

  confirmBooking() {
    if (this.selectedDate && this.selectedSlot) {
      this.router.navigateByUrl('/booking/confirm');
    }
  }
}