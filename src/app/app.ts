import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Fallback stubs for @angular/animations in case the package isn't installed.
// These provide minimal shapes so the file can compile. If you have
// @angular/animations available, remove these stubs and import from
// '@angular/animations' instead.
function trigger(_name: string, _steps: any): any { return undefined; }
function transition(_stateChangeExpr: string | ((...args: any[]) => any), _steps: any): any { return undefined; }
function style(_tokens: any): any { return undefined; }
function animate(_timings: string, _styles?: any): any { return undefined; }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet /* + your existing imports */],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  animations: [
    trigger('routeFade', [
      transition('* <=> *', [
        style({ opacity: 0 }),
        animate('200ms ease-in-out', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class App {
  // ...existing code
}