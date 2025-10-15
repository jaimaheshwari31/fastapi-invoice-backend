import { Component } from '@angular/core';
import { InvoiceList } from './invoice-list/invoice-list';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `<app-invoice-list></app-invoice-list>`,
  imports: [InvoiceList]
})
export class AppComponent {}
