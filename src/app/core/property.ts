import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Tenant {
  name: string;
  contact: string;
  unit: string;
}

export interface Property {
  name: string;
  address: string;
  type: string;
  tenants: Tenant[];
}

@Injectable({
  providedIn: 'root'
})
export class PropertyService {

  private propertiesSubject = new BehaviorSubject<Property[]>([]);
  properties$ = this.propertiesSubject.asObservable();

  addProperty(property: Property) {
    const current = this.propertiesSubject.value;
    this.propertiesSubject.next([...current, property]);
  }

  getProperties(): Property[] {
    return this.propertiesSubject.value;
  }
}