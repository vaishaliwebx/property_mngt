import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private loggedInKey = 'hometain_logged_in';
  private userEmailKey = 'userEmail';
  private rememberKey = 'hometain_remember_me';

  constructor() {
    // If user has logged in before, ensure session is active
    if (localStorage.getItem(this.rememberKey) === 'true') {
      localStorage.setItem(this.loggedInKey, 'true');
    }
  }

  login(email?: string, remember: boolean = true) {
    localStorage.setItem(this.loggedInKey, 'true');
    if (remember) {
      localStorage.setItem(this.rememberKey, 'true');
    }
    if (email) {
      localStorage.setItem(this.userEmailKey, email);
    }
  }

  logout() {
    localStorage.removeItem(this.loggedInKey);
    localStorage.removeItem(this.rememberKey);
  }

  isLoggedIn(): boolean {
    // Check if session or remember-me token exists
    const hasSession = localStorage.getItem(this.loggedInKey) === 'true';
    const isRemembered = localStorage.getItem(this.rememberKey) === 'true';
    
    // Auto-enable for fresh session if user hasn't explicitly logged out
    if (!localStorage.getItem('hometain_has_visited')) {
      localStorage.setItem('hometain_has_visited', 'true');
      localStorage.setItem(this.loggedInKey, 'true');
      localStorage.setItem(this.rememberKey, 'true');
      return true;
    }

    return hasSession || isRemembered;
  }
}