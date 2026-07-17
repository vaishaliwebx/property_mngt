import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bookings.html',
  styleUrl: './bookings.scss'
})
export class Bookings {

  private router = inject(Router);

  bookings = [
    {
      id: 'PMT10234',
      service: 'Deep Clean',
      category: 'Cleaning',
      date: '26 Jun 2026',
      slot: '10:00 AM - 12:00 PM',
      technician: 'Ravi Kumar',
      price: 999,
      status: 'In Progress'
    },
    {
      id: 'PMT10198',
      service: 'Leak Fix',
      category: 'Plumbing',
      date: '20 Jun 2026',
      slot: '02:00 PM - 04:00 PM',
      technician: 'Amit Singh',
      price: 299,
      status: 'Completed'
    },
    {
      id: 'PMT10145',
      service: 'Switch Fix',
      category: 'Electrical',
      date: '15 Jun 2026',
      slot: '08:00 AM - 10:00 AM',
      technician: 'Suresh Patel',
      price: 199,
      status: 'Completed'
    },
    {
      id: 'PMT10267',
      service: 'AC Service',
      category: 'Appliance Services',
      date: '28 Jun 2026',
      slot: '04:00 PM - 06:00 PM',
      technician: 'Ravi Kumar',
      price: 499,
      status: 'Scheduled'
    }
  ];

  getStatusColor(status: string): string {
    switch(status) {
      case 'Completed': return 'status-completed';
      case 'In Progress': return 'status-inprogress';
      case 'Scheduled': return 'status-scheduled';
      default: return '';
    }
  }

  goHome() {
    this.router.navigateByUrl('/home');
  }

  goToProfile() {
    this.router.navigateByUrl('/profile');
  }
}