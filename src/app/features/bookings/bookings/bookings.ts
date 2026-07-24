import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PropertyService } from '../../../core/property';
import { BookingsService, BookingRecord } from '../../../core/bookings.service';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bookings.html',
  styleUrl: './bookings.scss'
})
export class Bookings implements OnInit {
  private router = inject(Router);
  private propertyService = inject(PropertyService);
  private bookingsService = inject(BookingsService);

  activeFilter: 'all' | 'confirmed' | 'done' = 'all';
  selectedCategory = 'all';
  selectedLocation = 'all';

  // Toast States
  showToast = false;
  toastMessage = '';
  private toastTimeout: any;

  bookings: BookingRecord[] = [];

  ngOnInit() {
    this.bookings = this.bookingsService.getBookings();
  }

  setFilter(filter: 'all' | 'confirmed' | 'done') {
    this.activeFilter = filter;
  }

  onCategoryChange(event: any) {
    this.selectedCategory = event.target.value;
  }

  onLocationChange(event: any) {
    this.selectedLocation = event.target.value;
  }

  get filteredBookings(): BookingRecord[] {
    return this.bookings.filter(b => {
      const matchStatus = this.activeFilter === 'all' || b.status === this.activeFilter;
      const matchCategory = this.selectedCategory === 'all' || b.category === this.selectedCategory;
      const matchLocation = this.selectedLocation === 'all' || b.location.includes(this.selectedLocation);
      return matchStatus && matchCategory && matchLocation;
    });
  }

  openDetail(booking: BookingRecord) {
    // Strip # if it starts with #
    const cleanId = booking.id.startsWith('#') ? booking.id.substring(1) : booking.id;
    this.router.navigate(['/booking', cleanId]);
  }

  rateBooking(booking: any, rating: number, event: MouseEvent) {
    event.stopPropagation();
    this.bookingsService.rateBooking(booking.id, rating);
    this.showToastMessage(`Thank you! You rated ${booking.provider} ${rating} stars.`);
  }

  downloadInvoice(booking: BookingRecord, event: MouseEvent) {
    event.stopPropagation();
    this.showToastMessage(`Downloading invoice for booking ${booking.id}...`);
  }

  private showToastMessage(message: string) {
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toastMessage = message;
    this.showToast = true;
    this.toastTimeout = setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }

  goHome() {
    this.router.navigateByUrl('/home');
  }

  getInitials(name: string): string {
    if (!name) return 'HT';
    return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  }
}