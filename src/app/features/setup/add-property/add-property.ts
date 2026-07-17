import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { PropertyService } from '../../../core/property';

@Component({
  selector: 'app-add-property',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-property.html',
  styleUrl: './add-property.scss'
})
export class AddPropertyComponent {

  private router = inject(Router);
private propertyService = inject(PropertyService);

  propertyForm = new FormGroup({
  name: new FormControl('', Validators.required),
  address: new FormControl('', Validators.required),
  locality: new FormControl('', Validators.required),
  city: new FormControl('', Validators.required),
  state: new FormControl('', Validators.required),
  zipcode: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{6}$')]),
  type: new FormControl('', Validators.required),
  tenants: new FormArray([])
});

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
      this.propertyService.addProperty(this.propertyForm.value as any);
      console.log('Saved properties:', this.propertyService.getProperties());
      this.router.navigateByUrl('/home');;
    }
  }
}