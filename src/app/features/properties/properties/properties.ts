import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import { PropertyService, Property } from '../../../core/property';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-properties',
  standalone: true,
  imports: [CommonModule, AsyncPipe, ConfirmDialogComponent],
  templateUrl: './properties.html',
  styleUrl: './properties.scss'
})
export class PropertiesComponent {
  private router = inject(Router);
  private propertyService = inject(PropertyService);

  properties$ = this.propertyService.properties$;

  showDeleteConfirm = false;
  propertyToDelete: Property | null = null;

  goBack() {
    this.router.navigateByUrl('/home');
  }

  addNewProperty() {
    this.router.navigateByUrl('/setup/property');
  }

  editProperty(property: Property) {
    this.router.navigate(['/setup/property'], { queryParams: { id: property.id } });
  }

  askDelete(property: Property) {
    this.propertyToDelete = property;
    this.showDeleteConfirm = true;
  }

  confirmDelete() {
    if (this.propertyToDelete) {
      this.propertyService.removeProperty(this.propertyToDelete.id);
    }
    this.showDeleteConfirm = false;
    this.propertyToDelete = null;
  }

  cancelDelete() {
    this.showDeleteConfirm = false;
    this.propertyToDelete = null;
  }
}