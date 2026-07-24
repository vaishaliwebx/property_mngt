import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Tenant {
  name: string;
  contact: string;
  unit: string;
}

export interface Property {
  id: number;
  name: string;
  address: string;
  locality: string;
  city: string;
  state: string;
  zipcode: string;
  type: string;
  tenants: Tenant[];
}

@Injectable({
  providedIn: 'root'
})
export class PropertyService {

  private propertiesSubject = new BehaviorSubject<Property[]>([]);
  properties$ = this.propertiesSubject.asObservable();
  private idCounter = 1;

  addProperty(property: Omit<Property, 'id'>) {
    const current = this.propertiesSubject.value;
    const newProperty: Property = { ...property, id: this.idCounter++ };
    this.propertiesSubject.next([...current, newProperty]);
  }

  getProperties(): Property[] {
    return this.propertiesSubject.value;
  }

  getPropertyById(id: number): Property | undefined {
    return this.propertiesSubject.value.find(p => p.id === id);
  }

  updateProperty(id: number, updated: Omit<Property, 'id'>) {
    const current = this.propertiesSubject.value;
    const index = current.findIndex(p => p.id === id);
    if (index !== -1) {
      const newList = [...current];
      newList[index] = { ...updated, id };
      this.propertiesSubject.next(newList);
    }
  }

  removeProperty(id: number) {
    const current = this.propertiesSubject.value;
    this.propertiesSubject.next(current.filter(p => p.id !== id));
  }
}