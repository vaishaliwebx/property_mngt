import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../../core/cart';

const ALL_SERVICES = [
  { id: 4, name: 'Flooring services', price: 2000, duration: '2 hrs', category: 'Flooring',
    image: 'assets/images/services/flooring-service.jpg', servicemen: 2,
    description: 'Professional flooring repair and maintenance services.' },

  { id: 7, name: 'Oven Service', price: 700, duration: '1 hr', category: 'Appliance Services',
    image: 'assets/images/services/oven-service.jpg', servicemen: 1,
    description: 'Expert oven cleaning and servicing to keep it running efficiently.' },
  { id: 8, name: 'Washing Machine Service', price: 800, duration: '1 hr', category: 'Appliance Services',
    image: 'assets/images/services/washing-machine.jpg', servicemen: 1,
    description: 'Complete washing machine maintenance and repair service.' },
  { id: 9, name: 'Dishwasher Service', price: 900, duration: '2 hrs', category: 'Appliance Services',
    image: 'assets/images/services/dishwasher-service.jpg', servicemen: 1,
    description: 'Thorough dishwasher servicing for optimal performance.' },

  { id: 10, name: 'False Ceiling', price: 2500, duration: '3 hrs', category: 'Roofing',
    image: 'assets/images/services/false-ceiling.jpg', servicemen: 2,
    description: 'Elegant false ceiling installation to enhance your interiors.' },

  { id: 13, name: 'Wall Painting', price: 800, duration: '1 day', category: 'Painting',
    image: 'assets/images/services/wall-painting.jpg', servicemen: 2,
    description: 'Professional wall painting with premium finish.' },

  { id: 16, name: 'Furniture Repair', price: 700, duration: '1 hr', category: 'Carpentry',
    image: 'assets/images/services/flooring-service.jpg', servicemen: 1,
    description: 'Reliable furniture repair to restore your pieces like new.' },

  { id: 20, name: 'Wiring Repair', price: 600, duration: '2 hrs', category: 'Electrical',
    image: 'assets/images/services/wiring-repair.jpg', servicemen: 1,
    description: 'Safe and thorough electrical wiring repair service.' },
  { id: 21, name: 'AC Service', price: 1000, duration: '4 hrs', category: 'Electrical',
    image: 'assets/images/services/ac-service.jpg', servicemen: 1,
    description: 'Complete AC servicing for efficient cooling performance.' },

  { id: 23, name: 'Pipe Repair', price: 500, duration: '2 hrs', category: 'Plumbing',
    image: 'assets/images/services/pipe-repair.jpg', servicemen: 1,
    description: 'Reliable pipe repair and replacement service.' },
];

const WORKFLOW_STEPS = [
  { icon: '📋', title: 'Booking Confirmation', desc: 'Your booking is confirmed and scheduled' },
  { icon: '👨‍🔧', title: 'Expert Assignment', desc: 'A verified professional is assigned to your job' },
  { icon: '🔍', title: 'On-site Inspection', desc: 'Expert inspects the site before starting work' },
  { icon: '🛠️', title: 'Service Execution', desc: 'The service is carried out professionally' },
  { icon: '✅', title: 'Quality Check', desc: 'Work is reviewed to ensure it meets our standards' },
  { icon: '⭐', title: 'Customer Review', desc: 'You share feedback on your experience' },
];

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service-detail.html',
  styleUrl: './service-detail.scss'
})
export class ServiceDetail implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cartService = inject(CartService);

  service: any = null;
  workflowSteps = WORKFLOW_STEPS;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service = ALL_SERVICES.find(s => s.id === id);
  }

  isInCart(): boolean {
    return this.service ? this.cartService.isInCart(this.service.id) : false;
  }

  addToCart() {
    if (this.service) {
      if (this.cartService.isInCart(this.service.id)) {
        this.cartService.removeItem(this.service.id);
      } else {
        this.cartService.addItem(this.service);
      }
    }
  }

  goBack() {
    this.router.navigateByUrl('/home');
  }

  goToCart() {
    this.router.navigateByUrl('/cart');
  }
}