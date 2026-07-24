import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../../core/cart';

const ALL_PACKAGES = [
  { id: 25, name: 'Basic Home Care', price: 1299, duration: '3 hrs',
    image: 'assets/images/packages/homecarepackage.png',
    description: 'A quick essential home care service covering the basics to keep your home clean and functional.',
    includes: ['Basic Cleaning', 'Switch Fix', 'Leak Fix'] },
  { id: 26, name: 'Quick Fix', price: 1999, duration: '4 hrs',
    image: 'assets/images/packages/quickfix.png',
    description: 'Fast response package for common home issues. Get the most frequent problems fixed in one visit.',
    includes: ['Pipe Repair', 'Switch Fix', 'Door Repair', 'Basic Clean'] },
  { id: 27, name: 'Home Repair Package', price: 2999, duration: '6 hrs',
    image: 'assets/images/packages/homerepairpackage.png',
    description: 'Comprehensive repair package covering plumbing, electrical and carpentry in one go.',
    includes: ['Pipe Repair', 'Wiring Check', 'Furniture Fix', 'Door Repair', 'Leak Fix'] },
  { id: 28, name: 'Complete Flooring Care', price: 3999, duration: '1 day',
    image: 'assets/images/packages/floorcare.png',
    description: 'End to end flooring care from polishing to full replacement consultation.',
    includes: ['Floor Polish', 'Tile Repair', 'Deep Clean', 'Full Flooring Assessment'] },
  { id: 29, name: 'Roof Care', price: 4999, duration: '1 day',
    image: 'assets/images/packages/roofcarepackage.png',
    description: 'Complete roof health check and repair. Covers leaks, inspection and minor repairs.',
    includes: ['Roof Inspection', 'Leak Fix', 'Full Roof Repair Assessment', 'Waterproofing Check'] },
  { id: 30, name: 'Interior Care', price: 5999, duration: '2 days',
    image: 'assets/images/packages/interiorpackage.png',
    description: 'Transform your interiors with painting, cleaning and carpentry all in one package.',
    includes: ['Wall Painting', 'Deep Clean', 'Furniture Fix', 'Wiring Check', 'Switch Fix'] },
  { id: 31, name: 'Exterior Care', price: 6999, duration: '2 days',
    image: 'assets/images/packages/exteriorpackage.png',
    description: 'Full exterior maintenance covering roof, painting and structural checks.',
    includes: ['Exterior Painting', 'Roof Inspection', 'Leak Fix', 'Full Roof Repair Assessment'] },
  { id: 32, name: 'Premium Package', price: 8999, duration: '3 days',
    image: 'assets/images/packages/premium_package.png',
    description: 'Our most popular all-round package. Covers interiors, plumbing, electrical and appliances.',
    includes: ['Deep Clean', 'Full Audit', 'Full Inspection', 'AC Service', 'Wall Painting', 'Furniture Fix'] },
  { id: 33, name: 'Renovation Pack', price: 12999, duration: '5 days',
    image: 'assets/images/packages/renovationpackage.png',
    description: 'Planning a renovation? This pack covers everything from flooring to painting to carpentry.',
    includes: ['Full Flooring', 'Wall Painting', 'Custom Furniture', 'Wiring Check', 'Full Roof Repair'] },
  { id: 34, name: 'Full Maintenance', price: 14999, duration: '1 week',
    image: 'assets/images/packages/homemaintainence.png',
    description: 'The ultimate home maintenance package. Every corner of your home covered by our experts.',
    includes: ['Deep Clean', 'Full Audit', 'Full Inspection', 'AC Service', 'Wall Painting', 'Full Flooring', 'Roof Inspection', 'Custom Furniture', 'Dishwasher Service'] },
];

@Component({
  selector: 'app-package-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './package-detail.html',
  styleUrl: './package-detail.scss'
})
export class PackageDetail implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cartService = inject(CartService);

  package: any = null;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.package = ALL_PACKAGES.find(p => p.id === id);
  }

  isInCart(): boolean {
    return this.package ? this.cartService.isInCart(this.package.id) : false;
  }

  addToCart() {
    if (this.package) {
      if (this.cartService.isInCart(this.package.id)) {
        this.cartService.removeItem(this.package.id);
      } else {
        this.cartService.addItem(this.package);
      }
    }
  }

  goBack() {
    this.router.navigateByUrl('/home');
  }
}