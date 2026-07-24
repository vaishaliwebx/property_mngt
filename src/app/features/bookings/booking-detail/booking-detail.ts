import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingsService, BookingRecord } from '../../../core/bookings.service';

interface ReviewItem {
  avatar: string;
  name: string;
  date: string;
  rating: number;
  comment: string;
}

@Component({
  selector: 'app-booking-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-detail.html',
  styleUrl: './booking-detail.scss'
})
export class BookingDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private bookingsService = inject(BookingsService);

  booking: BookingRecord | null = null;

  // Mock review comments matching the screenshot exactly
  reviews: ReviewItem[] = [
    {
      avatar: 'DL',
      name: 'Devon Lane',
      date: '23 Feb, 2024',
      rating: 3,
      comment: '“This is amazing service i have ever get”'
    },
    {
      avatar: 'GH',
      name: 'Guy Hawkins',
      date: '23 Feb, 2024',
      rating: 3,
      comment: "I just love their service & the staff nature for work, I'd like to hire them again"
    },
    {
      avatar: 'JC',
      name: 'Jane Cooper',
      date: '23 Feb, 2024',
      rating: 3,
      comment: '“I love their work with ease, Thank you !”'
    }
  ];

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        const found = this.bookingsService.getBookingById(id);
        if (found) {
          this.booking = found;
        }
      }
    });
  }

  get perServicemanPrice(): number {
    if (!this.booking) return 0;
    const num = this.servicemenCount;
    return Math.round(this.booking.price / num);
  }

  get servicemenCount(): number {
    if (!this.booking) return 1;
    const match = this.booking.servicemen.match(/\d+/);
    return match ? Number(match[0]) : 1;
  }

  get taxAmount(): number {
    if (!this.booking) return 0;
    return Math.round(this.booking.price * 0.02);
  }

  get platformFees(): number {
    return 0;
  }

  get totalAmount(): number {
    if (!this.booking) return 0;
    return this.booking.price + this.taxAmount;
  }

  goBack() {
    this.router.navigateByUrl('/bookings');
  }

  cancelBooking() {
    if (this.booking) {
      this.bookingsService.cancelBooking(this.booking.id);
      this.router.navigateByUrl('/bookings');
    }
  }
}
