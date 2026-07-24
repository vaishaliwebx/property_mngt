import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../../core/cart';
import { PropertyService } from '../../../core/property';

export interface ServiceItem extends CartItem {
  id: number;
  name: string;
  price: number;
  duration: string;
  category?: string;
  provider?: string;
  rating?: number;
  image?: string;
}

export interface PackageItem {
  id: number;
  name: string;
  price: number;
  duration: string;
  image?: string;
  badge?: string;
  highlighted?: boolean;
  description?: string;
  iconPath?: string;
}

export interface CategoryItem {
  id: number;
  name: string;
  icon: string;
  iconPath: string;
  services: ServiceItem[];
}

export interface BannerItem {
  id: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  buttonText: string;
  badgeText?: string;
  gradient: string;
  iconPath: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit, OnDestroy {
  private router = inject(Router);
  private cartService = inject(CartService);
  private propertyService = inject(PropertyService);

  cart$ = this.cartService.cart$;
  searchQuery = '';

  // Banners Carousel
  banners: BannerItem[] = [
    {
      id: 1,
      eyebrow: 'Hello there, Vaish 👋',
      title: 'Get 20% OFF on Full Home Maintenance',
      subtitle: 'Complete plumbing, electrical & AC tune-ups in 1 booking',
      buttonText: 'Book package now',
      badgeText: 'LIMITED OFFER',
      gradient: 'linear-gradient(120deg, #fff5ee 0%, #ffe8d6 60%, #fff0e6 100%)',
      iconPath: 'M3 11l9-7 9 7M5 10v10h14V10'
    },
    {
      id: 2,
      eyebrow: 'Transform Your Living Space 🎨',
      title: 'Professional Wall Painting & Wood Polish',
      subtitle: 'Eco-friendly washable paints with 1-year service warranty',
      buttonText: 'Explore painting',
      badgeText: 'FESTIVE CARE',
      gradient: 'linear-gradient(120deg, #f0fdf4 0%, #dcfce7 60%, #bbf7d0 100%)',
      iconPath: 'M9 3h6v6l-3 2-3-2z M12 17v4'
    },
    {
      id: 3,
      eyebrow: 'Express Appliance Care ⚡',
      title: 'Fast 30-Min AC Deep Clean & Gas Refill',
      subtitle: 'Top certified servicemen at your doorstep today',
      buttonText: 'Book AC service',
      badgeText: 'EXPRESS CARE',
      gradient: 'linear-gradient(120deg, #eff6ff 0%, #dbeafe 60%, #bfdbfe 100%)',
      iconPath: 'M9 3L4 13h6l-1 8 9-12h-6z'
    }
  ];

  activeBannerIndex = 0;
  private bannerTimer: any;

  ngOnInit() {
    this.startBannerAutoShift();
  }

  ngOnDestroy() {
    this.stopBannerAutoShift();
  }

  startBannerAutoShift() {
    this.stopBannerAutoShift();
    this.bannerTimer = setInterval(() => {
      this.nextBanner();
    }, 4500);
  }

  stopBannerAutoShift() {
    if (this.bannerTimer) {
      clearInterval(this.bannerTimer);
      this.bannerTimer = null;
    }
  }

  setBanner(index: number) {
    this.activeBannerIndex = index;
    this.startBannerAutoShift();
  }

  nextBanner() {
    this.activeBannerIndex = (this.activeBannerIndex + 1) % this.banners.length;
  }

  prevBanner() {
    this.activeBannerIndex = (this.activeBannerIndex - 1 + this.banners.length) % this.banners.length;
  }

  // Original Real Categories and Services Data
  categories: CategoryItem[] = [
    {
      id: 2,
      name: 'Flooring',
      icon: '🧱',
      iconPath: 'M4 4h16v16H4z M4 12h16 M12 4v16',
      services: [
        { id: 4, name: 'Flooring services', price: 2000, duration: '2 hrs', category: 'Flooring', provider: 'Hometain Specialist', rating: 4.8, image: 'assets/images/services/flooring-service.jpg' },
      ]
    },
    {
      id: 3,
      name: 'Appliance Services',
      icon: '🔌',
      iconPath: 'M12 2v6M9 3v5M15 3v5M6 8h12v12a2 2 0 01-2 2H8a2 2 0 01-2-2V8z',
      services: [
        { id: 7, name: 'Oven Service', price: 700, duration: '1 hr', category: 'Appliance Services', provider: 'Appliance Tech', rating: 4.7, image: 'assets/images/services/oven-service.jpg' },
        { id: 8, name: 'Washing Machine Service', price: 800, duration: '1 hr', category: 'Appliance Services', provider: 'Appliance Tech', rating: 4.9, image: 'assets/images/services/washing-machine.jpg' },
        { id: 9, name: 'Dishwasher Service', price: 900, duration: '2 hrs', category: 'Appliance Services', provider: 'Appliance Tech', rating: 4.6, image: 'assets/images/services/dishwasher-service.jpg' },
      ]
    },
    {
      id: 4,
      name: 'Roofing',
      icon: '🏠',
      iconPath: 'M3 11l9-7 9 7M5 10v10h14V10',
      services: [
        { id: 10, name: 'False Ceiling', price: 2500, duration: '3 hrs', category: 'Roofing', provider: 'Roofing Master', rating: 4.9, image: 'assets/images/services/false-ceiling.jpg' },
      ]
    },
    {
      id: 5,
      name: 'Painting',
      icon: '🎨',
      iconPath: 'M9 3h6v6l-3 2-3-2z M12 17v4',
      services: [
        { id: 13, name: 'Wall Painting', price: 800, duration: '1 day', category: 'Painting', provider: 'Master Painter', rating: 4.8, image: 'assets/images/services/wall-painting.jpg' },
      ]
    },
    {
      id: 6,
      name: 'Carpentry',
      icon: '🛠️',
      iconPath: 'M6 21v-4a6 6 0 0112 0v4 M9 21v-3M15 21v-3',
      services: [
        { id: 16, name: 'Furniture Repair', price: 700, duration: '1 hr', category: 'Carpentry', provider: 'Wood Specialist', rating: 4.7, image: 'assets/images/services/flooring-service.jpg' },
      ]
    },
    {
      id: 7,
      name: 'Electrical',
      icon: '⚡',
      iconPath: 'M9 3L4 13h6l-1 8 9-12h-6z',
      services: [
        { id: 20, name: 'Wiring Repair', price: 600, duration: '2 hrs', category: 'Electrical', provider: 'Certified Electrician', rating: 4.8, image: 'assets/images/services/wiring-repair.jpg' },
        { id: 21, name: 'AC Service', price: 1000, duration: '4 hrs', category: 'Electrical', provider: 'AC Cooling Expert', rating: 5.0, image: 'assets/images/services/ac-service.jpg' },
      ]
    },
    {
      id: 8,
      name: 'Plumbing',
      icon: '🔧',
      iconPath: 'M6 4h6v6a4 4 0 004 4h2',
      services: [
        { id: 23, name: 'Pipe Repair', price: 500, duration: '2 hrs', category: 'Plumbing', provider: 'Plumbing Specialist', rating: 4.9, image: 'assets/images/services/pipe-repair.jpg' },
      ]
    }
  ];

  // Original Real Service Packages Data with Visual Hierarchy & Benefits
  servicePackages: PackageItem[] = [
    {
      id: 25,
      name: 'Basic Home Care',
      price: 1299,
      duration: '3 hrs',
      badge: 'BEST VALUE',
      highlighted: true,
      description: 'Covers 2 rooms, dusting + mopping',
      iconPath: 'M9 3h6l1 4H8z M6 7h12l-1.2 12.2a2 2 0 01-2 1.8H9.2a2 2 0 01-2-1.8z'
    },
    {
      id: 26,
      name: 'Quick Fix',
      price: 1999,
      duration: '4 hrs',
      badge: 'POPULAR',
      description: 'Quick leak & electrical fix',
      iconPath: 'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z'
    },
    {
      id: 27,
      name: 'Home Repair Package',
      price: 2999,
      duration: '6 hrs',
      description: 'Full home inspection + repairs',
      iconPath: 'M3 11l9-7 9 7M5 10v10h14V10'
    },
    {
      id: 28,
      name: 'Complete Flooring Care',
      price: 3999,
      duration: '1 day',
      description: 'Tile polish & deep scrub',
      iconPath: 'M4 4h16v16H4z M4 12h16 M12 4v16'
    },
    {
      id: 29,
      name: 'Roof Care',
      price: 4999,
      duration: '1 day',
      description: 'Leak prevention & tile fix',
      iconPath: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'
    },
    {
      id: 30,
      name: 'Interior Care',
      price: 5999,
      duration: '2 days',
      description: 'Living room & bedroom care',
      iconPath: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z'
    },
    {
      id: 31,
      name: 'Exterior Care',
      price: 6999,
      duration: '2 days',
      description: 'Wall & facade wash',
      iconPath: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16'
    },
    {
      id: 32,
      name: 'Premium Package',
      price: 8999,
      duration: '3 days',
      description: 'All-inclusive home care',
      iconPath: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'
    },
    {
      id: 33,
      name: 'Renovation Pack',
      price: 12999,
      duration: '5 days',
      description: 'Full remodeling support',
      iconPath: 'M6 21v-4a6 6 0 0112 0v4 M9 21v-3M15 21v-3'
    },
    {
      id: 34,
      name: 'Full Maintenance',
      price: 14999,
      duration: '1 week',
      description: '365 days priority care',
      iconPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'
    }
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

  goToProperties() {
    this.router.navigateByUrl('/properties');
  }

  viewPackage(id: number) {
    this.router.navigate(['/package', id]);
  }

  viewService(id: number) {
    this.router.navigate(['/service', id]);
  }

  onSearch(event: any) {
    this.searchQuery = event.target.value.toLowerCase();
  }

  get filteredServices(): ServiceItem[] {
    if (!this.searchQuery) return this.selectedCategory.services;
    return this.selectedCategory.services.filter(s =>
      s.name.toLowerCase().includes(this.searchQuery)
    );
  }

  get userInitial(): string {
    const email = localStorage.getItem('userEmail') || 'V';
    return email.charAt(0).toUpperCase();
  }

  get primaryPropertyName(): string {
    const properties = this.propertyService.getProperties();
    return properties.length > 0 ? properties[0].name : 'Home';
  }

  get primaryPropertyAddress(): string {
    const properties = this.propertyService.getProperties();
    if (properties.length === 0) return 'Tap to select property';
    const p = properties[0];
    return `${p.address}, ${p.locality}`;
  }

  getInitials(name?: string): string {
    if (!name) return 'HT';
    return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  }
}
