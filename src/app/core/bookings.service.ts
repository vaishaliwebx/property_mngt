import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface BookingRecord {
  id: string;
  name: string;
  category: string;
  price: number;
  status: 'confirmed' | 'done' | 'pending';
  servicemen: string;
  date: string;
  time: string;
  location: string;
  provider: string;
  rating: number;
  paymentMethod: string;
  iconPath: string;
  userRating?: number;
}

@Injectable({
  providedIn: 'root'
})
export class BookingsService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/bookings';

  bookings: BookingRecord[] = [];

  constructor() {
    this.loadBookings();
  }

  loadBookings() {
    this.http.get<BookingRecord[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.bookings.length = 0;
        this.bookings.push(...data);
      },
      error: (err) => console.error('Failed to load bookings from SQL database', err)
    });
  }

  getBookings(): BookingRecord[] {
    return this.bookings;
  }

  getBookingById(id: string): BookingRecord | undefined {
    const cleanId = id.startsWith('#') ? id.substring(1) : id;
    return this.bookings.find(b => b.id === cleanId || b.id === `#${cleanId}`);
  }

  cancelBooking(id: string) {
    const cleanId = id.startsWith('#') ? id.substring(1) : id;
    this.http.delete<any>(`${this.apiUrl}/${cleanId}`).subscribe({
      next: () => this.loadBookings(),
      error: (err) => console.error('Failed to cancel booking in SQL database', err)
    });
  }

  rateBooking(id: string, rating: number) {
    const cleanId = id.startsWith('#') ? id.substring(1) : id;
    this.http.put<any>(`${this.apiUrl}/${cleanId}/rate`, { rating }).subscribe({
      next: () => this.loadBookings(),
      error: (err) => console.error('Failed to save rating in SQL database', err)
    });
  }
}
