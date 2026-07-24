import { Component, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule, AsyncPipe } from '@angular/common';
import { CartService } from './core/cart';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private router = inject(Router);
  private cartService = inject(CartService);

  cart$ = this.cartService.cart$;
  currentRoute = '';
  railClosed = false;

  constructor() {
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe((e: any) => {
      this.currentRoute = e.urlAfterRedirects || e.url;
    });
  }

  get isAuthOrSetup(): boolean {
    return this.currentRoute.includes('/auth') || this.currentRoute.includes('/setup');
  }

  toggleRail() {
    this.railClosed = !this.railClosed;
  }

  navigate(path: string) {
    this.router.navigateByUrl(path);
  }

  isActive(path: string): boolean {
    return this.currentRoute.includes(path);
  }
}