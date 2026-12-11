import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PropertyService } from '../../../core/property';
import { AuthService } from '../../../core/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit {
  private router = inject(Router);
  private propertyService = inject(PropertyService);
  private authService = inject(AuthService);

  user = {
    name: 'User',
    email: 'user@example.com',
    phone: '+91 98765 43210',
    avatarUrl: ''
  };

  editUser = {
    name: '',
    email: '',
    phone: '',
    avatarUrl: ''
  };

  showEditModal = false;
  showToast = false;
  toastMessage = '';
  private toastTimeout: any;

  ngOnInit() {
    const savedName = localStorage.getItem('userName');
    const savedEmail = localStorage.getItem('userEmail');
    this.user.name = savedName && !savedName.toLowerCase().includes('vaish') ? savedName : 'User';
    this.user.email = savedEmail && !savedEmail.toLowerCase().includes('vaish') ? savedEmail : 'user@example.com';
    this.user.phone = localStorage.getItem('userPhone') || '+91 98765 43210';
    this.user.avatarUrl = localStorage.getItem('userAvatarUrl') || '';
  }

  get propertiesCount(): number {
    return this.propertyService.getProperties().length;
  }

  goToBookings() {
    this.router.navigateByUrl('/bookings');
  }

  goToProperties() {
    this.router.navigateByUrl('/properties');
  }

  goToAbout() {
    this.router.navigateByUrl('/about');
  }

  openEditModal() {
    this.editUser = { ...this.user };
    this.showEditModal = true;
  }

  closeEditModal() {
    this.showEditModal = false;
  }

  onFileSelected(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.editUser.avatarUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removePhoto() {
    this.editUser.avatarUrl = '';
  }

  saveProfile() {
    if (this.editUser.name.trim() && this.editUser.email.trim()) {
      this.user = { ...this.editUser };
      localStorage.setItem('userName', this.user.name);
      localStorage.setItem('userEmail', this.user.email);
      localStorage.setItem('userPhone', this.user.phone);
      localStorage.setItem('userAvatarUrl', this.user.avatarUrl);
      
      this.showEditModal = false;
      this.showToastMessage('Profile updated successfully!');
    }
  }

  private showToastMessage(message: string) {
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toastMessage = message;
    this.showToast = true;
    this.toastTimeout = setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }

  logout() {
    this.authService.logout();
    this.router.navigateByUrl('/auth');
  }
}