import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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

const DEFAULT_PROPERTIES: Property[] = [
  {
    id: 1,
    name: 'Flat 402, Banjara Hills',
    address: 'Flat 402, Mount Meru Apartments, Road No. 3',
    locality: 'Banjara Hills',
    city: 'Hyderabad',
    state: 'Telangana',
    zipcode: '500034',
    type: 'Apartment',
    tenants: [{ name: 'Sohan Kumar', contact: '+91 98765 43210', unit: '402' }]
  }
];

@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/properties';

  private propertiesSubject = new BehaviorSubject<Property[]>([]);
  properties$ = this.propertiesSubject.asObservable();
  private fallbackId = 2;

  constructor() {
    this.loadProperties();
  }

  loadProperties() {
    this.http.get<Property[]>(this.apiUrl).subscribe({
      next: (props) => this.propertiesSubject.next(props),
      error: () => {
        if (this.propertiesSubject.value.length === 0) {
          this.propertiesSubject.next([...DEFAULT_PROPERTIES]);
        }
      }
    });
  }

  addProperty(property: Omit<Property, 'id'>) {
    this.http.post<Property>(this.apiUrl, property).subscribe({
      next: () => this.loadProperties(),
      error: () => {
        const current = this.propertiesSubject.value;
        this.propertiesSubject.next([...current, { ...property, id: this.fallbackId++ }]);
      }
    });
  }

  getProperties(): Property[] {
    return this.propertiesSubject.value;
  }

  getPropertyById(id: number): Property | undefined {
    return this.propertiesSubject.value.find(p => p.id === id);
  }

  updateProperty(id: number, updated: Omit<Property, 'id'>) {
    this.http.put<Property>(`${this.apiUrl}/${id}`, updated).subscribe({
      next: () => this.loadProperties(),
      error: () => {
        const current = this.propertiesSubject.value;
        const idx = current.findIndex(p => p.id === id);
        if (idx !== -1) {
          const next = [...current];
          next[idx] = { ...updated, id };
          this.propertiesSubject.next(next);
        }
      }
    });
  }

  removeProperty(id: number) {
    this.http.delete<any>(`${this.apiUrl}/${id}`).subscribe({
      next: () => this.loadProperties(),
      error: () => {
        this.propertiesSubject.next(this.propertiesSubject.value.filter(p => p.id !== id));
      }
    });
  }
}