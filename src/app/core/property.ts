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

@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/properties';

  private propertiesSubject = new BehaviorSubject<Property[]>([]);
  properties$ = this.propertiesSubject.asObservable();

  constructor() {
    this.loadProperties();
  }

  loadProperties() {
    this.http.get<Property[]>(this.apiUrl).subscribe({
      next: (props) => this.propertiesSubject.next(props),
      error: (err) => console.error('Failed to load properties from SQL database', err)
    });
  }

  addProperty(property: Omit<Property, 'id'>) {
    this.http.post<Property>(this.apiUrl, property).subscribe({
      next: () => this.loadProperties(),
      error: (err) => console.error('Failed to add property to SQL database', err)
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
      error: (err) => console.error('Failed to update property in SQL database', err)
    });
  }

  removeProperty(id: number) {
    this.http.delete<any>(`${this.apiUrl}/${id}`).subscribe({
      next: () => this.loadProperties(),
      error: (err) => console.error('Failed to delete property from SQL database', err)
    });
  }
}