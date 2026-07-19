import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { PropertyService } from '../../../core/property';
import { STATES_CITIES, STATES_LIST } from '../../../shared/components/india-states-cities';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-add-property',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ConfirmDialogComponent],
  templateUrl: './add-property.html',
  styleUrl: './add-property.scss'
})
export class AddPropertyComponent {

  private router = inject(Router);
  private propertyService = inject(PropertyService);

  showConfirmDialog = false;
  showNoTenantWarning = false;

  states = STATES_LIST;
  cities: string[] = STATES_CITIES['Telangana'];

  propertyForm = new FormGroup({
    name: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
    locality: new FormControl('', Validators.required),
    city: new FormControl('', Validators.required),
    state: new FormControl('Telangana', Validators.required),
    zipcode: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{6}$')]),
    type: new FormControl('', Validators.required),
    tenants: new FormArray([])
  });

  constructor() {
    this.propertyForm.get('state')?.valueChanges.subscribe(state => {
      this.cities = STATES_CITIES[state as string] || [];
      this.propertyForm.get('city')?.setValue('');
    });
  }

  get tenants() {
    return this.propertyForm.get('tenants') as FormArray;
  }

  addTenant() {
    this.tenants.push(new FormGroup({
      name: new FormControl('', Validators.required),
      contact: new FormControl('', Validators.required),
      unit: new FormControl('')
    }));
  }

  removeTenant(index: number) {
    this.tenants.removeAt(index);
  }

  onSubmit() {
    if (this.propertyForm.valid) {
      if (this.tenants.length === 0) {
        this.showNoTenantWarning = true;
      } else {
        this.showConfirmDialog = true;
      }
    }
  }

  confirmWithoutTenant() {
    this.showNoTenantWarning = false;
    this.showConfirmDialog = true;
  }

  cancelNoTenantWarning() {
    this.showNoTenantWarning = false;
  }

  confirmAddProperty() {
    this.propertyService.addProperty(this.propertyForm.value as any);
    console.log('Saved properties:', this.propertyService.getProperties());
    this.showConfirmDialog = false;
    this.router.navigateByUrl('/home');
  }

  cancelAddProperty() {
    this.showConfirmDialog = false;
  }
}