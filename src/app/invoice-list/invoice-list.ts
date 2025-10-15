import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvoiceService } from '../service/invoice.service';
import { InvoiceViewEdit } from '../invoice-view-edit/invoice-view-edit';

@Component({
  selector: 'app-invoice-list',
  standalone: true,
  templateUrl: './invoice-list.html',
  styleUrls: ['./invoice-list.css'],
  imports: [CommonModule, InvoiceViewEdit]
})
export class InvoiceList {
  files: string[] = [];
  selectedFile: string|null = null;

  constructor(private invoiceService: InvoiceService) {}

  ngOnInit() {
    this.invoiceService.listInvoices().subscribe(files => this.files = files);
  }

  onViewEdit(file: string) {
    this.selectedFile = file;
  }
}
