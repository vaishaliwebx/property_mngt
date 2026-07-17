import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/cart';

interface ServiceItem {
  id: number;
  name: string;
  price: number;
  duration: string;
}

interface CategoryItem {
  id: number;
  name: string;
  icon: string;
  services: ServiceItem[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

  private router = inject(Router);
  private cartService = inject(CartService);

  cart$ = this.cartService.cart$;

  // 8 real service categories — no Packages mixed in here
  categories: CategoryItem[] = [
    {
      id: 1,
      name: 'Cleaning',
      icon: '🧹',
      services: [
        { id: 1, name: 'Basic Clean', price: 499, duration: '2 hrs' },
        { id: 2, name: 'Deep Clean', price: 999, duration: '4 hrs' },
        { id: 3, name: 'Move-in Clean', price: 1499, duration: '6 hrs' },
      ]
    },
    {
      id: 2,
      name: 'Flooring',
      icon: '🧱',
      services: [
        { id: 4, name: 'Flooring services', price: 2000, duration: '2 hrs' },
      ]
    },
    {
      id: 3,
      name: 'Appliance Services',
      icon: '🔌',
      services: [
        { id: 7, name: 'Oven Service', price: 700, duration: '1 hr' },
        { id: 8, name: 'Washing Machine Service', price: 800, duration: '1 hr' },
        { id: 9, name: 'Dishwasher Service', price: 900, duration: '2 hrs' },
      ]
    },
    {
      id: 4,
      name: 'Roofing',
      icon: '🏠',
      services: [
        { id: 10, name: 'Leak Fix', price: 1499, duration: '3 hrs' },
        { id: 11, name: 'Roof Inspection', price: 999, duration: '2 hrs' },
        { id: 12, name: 'Full Roof Repair', price: 14999, duration: '2 days' },
      ]
    },
    {
      id: 5,
      name: 'Painting',
      icon: '🎨',
      services: [
        { id: 13, name: 'Wall Painting', price: 800, duration: '1 day' },
      ]
    },
    {
      id: 6,
      name: 'Carpentry',
      icon: '🛠️',
      services: [
        { id: 16, name: 'Furniture Fix', price: 399, duration: '1 hr' },
        { id: 17, name: 'Door Repair', price: 599, duration: '2 hrs' },
        { id: 18, name: 'Custom Furniture', price: 4999, duration: '2 days' },
      ]
    },
    {
      id: 7,
      name: 'Electrical',
      icon: '⚡',
      services: [
        { id: 19, name: 'Switch Fix', price: 199, duration: '30 mins' },
        { id: 20, name: 'Wiring Check', price: 699, duration: '2 hrs' },
        { id: 21, name: 'Full Audit', price: 1299, duration: '4 hrs' },
      ]
    },
    {
      id: 8,
      name: 'Plumbing',
      icon: '🔧',
      services: [
        { id: 22, name: 'Leak Fix', price: 299, duration: '1 hr' },
        { id: 23, name: 'Pipe Repair', price: 599, duration: '2 hrs' },
        { id: 24, name: 'Full Inspection', price: 899, duration: '3 hrs' },
      ]
    }
  ];

  // Separate — these match ALL_PACKAGES in package-detail.ts and have real detail pages
  servicePackages: ServiceItem[] = [
    { id: 25, name: 'Basic Home Care', price: 1299, duration: '3 hrs' },
    { id: 26, name: 'Quick Fix', price: 1999, duration: '4 hrs' },
    { id: 27, name: 'Home Repair Package', price: 2999, duration: '6 hrs' },
    { id: 28, name: 'Complete Flooring Care', price: 3999, duration: '1 day' },
    { id: 29, name: 'Roof Care', price: 4999, duration: '1 day' },
    { id: 30, name: 'Interior Care', price: 5999, duration: '2 days' },
    { id: 31, name: 'Exterior Care', price: 6999, duration: '2 days' },
    { id: 32, name: 'Premium Package', price: 8999, duration: '3 days' },
    { id: 33, name: 'Renovation Pack', price: 12999, duration: '5 days' },
    { id: 34, name: 'Full Maintenance', price: 14999, duration: '1 week' },
  ];

  selectedCategory = this.categories[0];

  selectCategory(category: CategoryItem) {
    this.selectedCategory = category;
  }

  addToCart(item: ServiceItem) {
    if (this.cartService.isInCart(item.id)) {
      this.cartService.removeItem(item.id);
    } else {
      this.cartService.addItem(item);
    }
  }

  isInCart(id: number): boolean {
    return this.cartService.isInCart(id);
  }

  goToCart() {
    this.router.navigateByUrl('/cart');
  }

  goToProfile() {
    this.router.navigateByUrl('/profile');
  }

  viewPackage(id: number) {
    this.router.navigate(['/package', id]);
  }

  searchQuery = '';

  onSearch(event: any) {
    this.searchQuery = event.target.value.toLowerCase();
  }

  get filteredServices() {
    if (!this.searchQuery) return this.selectedCategory.services;
    return this.selectedCategory.services.filter(s =>
      s.name.toLowerCase().includes(this.searchQuery)
    );
  }
}