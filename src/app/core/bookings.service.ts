import { Injectable } from '@angular/core';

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
  private bookings: BookingRecord[] = [
    {
      id: 'HT-8821',
      name: 'AC Service & Deep Clean',
      category: 'Electrical',
      price: 1000,
      status: 'confirmed',
      servicemen: '1 Certified Specialist',
      date: '24 Jul, 2026',
      time: '10:00 AM',
      location: 'Flat 402, Banjara Hills, Hyderabad',
      provider: 'Rahul Kumar (AC Tech)',
      rating: 5.0,
      paymentMethod: 'Paid via UPI',
      iconPath: 'M9 3L4 13h6l-1 8 9-12h-6z'
    },
    {
      id: 'HT-8822',
      name: 'Basic Home Care Package',
      category: 'Service Package',
      price: 1299,
      status: 'confirmed',
      servicemen: '2 Servicemen',
      date: '26 Jul, 2026',
      time: '02:30 PM',
      location: 'Flat 402, Banjara Hills, Hyderabad',
      provider: 'Hometain Care Team',
      rating: 4.9,
      paymentMethod: 'Paid via Card',
      iconPath: 'M9 3h6l1 4H8z M6 7h12l-1.2 12.2a2 2 0 01-2 1.8H9.2a2 2 0 01-2-1.8z'
    },
    {
      id: 'HT-8790',
      name: 'False Ceiling Installation',
      category: 'Roofing',
      price: 2500,
      status: 'done',
      servicemen: '2 Roofing Masters',
      date: '15 Jul, 2026',
      time: '11:00 AM',
      location: 'Flat 402, Banjara Hills, Hyderabad',
      provider: 'Suresh V. (Roofing Specialist)',
      rating: 4.8,
      paymentMethod: 'Paid online',
      iconPath: 'M3 11l9-7 9 7M5 10v10h14V10',
      userRating: 0
    },
    {
      id: 'HT-8650',
      name: 'Wiring Repair & Inspection',
      category: 'Electrical',
      price: 600,
      status: 'done',
      servicemen: '1 Electrician',
      date: '02 Jul, 2026',
      time: '04:00 PM',
      location: 'Flat 402, Banjara Hills, Hyderabad',
      provider: 'Ricky Smith',
      rating: 4.7,
      paymentMethod: 'Paid online',
      iconPath: 'M9 3L4 13h6l-1 8 9-12h-6z',
      userRating: 0
    }
  ];

  getBookings(): BookingRecord[] {
    return this.bookings;
  }

  getBookingById(id: string): BookingRecord | undefined {
    // strip # if present
    const cleanId = id.startsWith('#') ? id.substring(1) : id;
    return this.bookings.find(b => b.id === cleanId || b.id === `#${cleanId}`);
  }

  cancelBooking(id: string) {
    const booking = this.getBookingById(id);
    if (booking) {
      // Find index and remove or set status
      const index = this.bookings.indexOf(booking);
      if (index > -1) {
        this.bookings.splice(index, 1);
      }
    }
  }

  rateBooking(id: string, rating: number) {
    const booking = this.getBookingById(id);
    if (booking) {
      booking.userRating = rating;
    }
  }
}
