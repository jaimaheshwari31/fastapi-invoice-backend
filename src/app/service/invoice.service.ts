// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({ providedIn: 'root' })
// export class InvoiceService {
//   private baseUrl = 'http://localhost:5000';

//   constructor(private http: HttpClient) {}

//   listInvoices(): Observable<string[]> {
//     return this.http.get<string[]>(`${this.baseUrl}/invoice`);
//   }

//   getInvoice(filename: string): Observable<any> {
//     return this.http.get<any>(`${this.baseUrl}/invoice?filename=${filename}`);
//   }

//   saveInvoice(filename: string, invoice: any): Observable<any> {
//     return this.http.post<any>(`${this.baseUrl}/save_invoice`, { filename, invoice });
//   }
// }



//connect angular to fast api


import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environment'; // Adjust relative path as needed
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class InvoiceService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Fetches a list of invoices (files)
  listInvoices(): Observable<any> {
    return this.http.get(`${this.apiUrl}/invoice`);
  }

  // Fetches a single invoice by filename
  getInvoice(filename: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/invoice?filename=${filename}`);
  }

  // Saves/updates an invoice
  saveInvoice(filename: string, invoice: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/save_invoice`, { filename, invoice });
  }

  // Already present
  getInvoices() {
    return this.http.get(`${this.apiUrl}/invoices`);
  }
}
