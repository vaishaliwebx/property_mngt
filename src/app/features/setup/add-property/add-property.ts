import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, FormArray } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { PropertyService, Property } from '../../../core/property';
import { STATES_CITIES, STATES_LIST } from '../../../shared/components/india-states-cities';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-add-property',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ConfirmDialogComponent],
  templateUrl: './add-property.html',
  styleUrl: './add-property.scss'
})
export class AddPropertyComponent implements OnInit {

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private propertyService = inject(PropertyService);

  showConfirmDialog = false;
  showNoTenantWarning = false;
  isEditMode = false;
  editingPropertyId: number | null = null;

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
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        const propId = Number(params['id']);
        const prop = this.propertyService.getPropertyById(propId);
        if (prop) {
          this.isEditMode = true;
          this.editingPropertyId = propId;
          this.loadPropertyData(prop);
        }
      }
    });
  }

  loadPropertyData(prop: Property) {
    if (prop.state && STATES_CITIES[prop.state]) {
      this.cities = STATES_CITIES[prop.state];
    }
    this.propertyForm.patchValue({
      name: prop.name,
      address: prop.address,
      locality: prop.locality,
      state: prop.state,
      city: prop.city,
      zipcode: prop.zipcode,
      type: prop.type
    });

    this.tenants.clear();
    if (prop.tenants && prop.tenants.length) {
      prop.tenants.forEach(t => {
        this.tenants.push(new FormGroup({
          name: new FormControl(t.name, Validators.required),
          contact: new FormControl(t.contact, Validators.required),
          unit: new FormControl(t.unit || '')
        }));
      });
    }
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
    if (this.isEditMode && this.editingPropertyId !== null) {
      this.propertyService.updateProperty(this.editingPropertyId, this.propertyForm.value as any);
      this.showConfirmDialog = false;
      this.router.navigateByUrl('/properties');
    } else {
      this.propertyService.addProperty(this.propertyForm.value as any);
      this.showConfirmDialog = false;
      this.router.navigateByUrl('/home');
    }
  }

  goBack() {
    this.router.navigateByUrl('/properties');
  }

  cancelAddProperty() {
    this.showConfirmDialog = false;
  }
}