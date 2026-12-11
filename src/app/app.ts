import { Component, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private router = inject(Router);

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