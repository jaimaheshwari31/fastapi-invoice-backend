// import { Component, Input, SimpleChanges, OnChanges } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { InvoiceService } from '../service/invoice.service';

// @Component({
//   selector: 'app-invoice-view-edit',
//   standalone: true,
//   templateUrl: './invoice-view-edit.html',
//   styleUrls: ['./invoice-view-edit.css'],
//   imports: [CommonModule, FormsModule]
// })
// export class InvoiceViewEdit implements OnChanges {
//   @Input() filename: string = '';
//   invoice: any = null;
//   loadError: string|null = null;
//   tabIndex: number = 0;
//   public objectKeys = Object.keys;

//   constructor(private invoiceService: InvoiceService) {}

//   ngOnChanges(changes: SimpleChanges) {
//     if (changes['filename'] && this.filename) {
//       this.loadInvoice();
//     }
//   }

//   loadInvoice() {
//     this.invoiceService.getInvoice(this.filename)
//       .subscribe({
//         next: (response) => {
//           console.log('API response:', response);
//           if (response && response.status === 'success' && response.invoice) {
//             this.invoice = response.invoice;
//             this.loadError = null;
//           } else {
//             this.invoice = null;
//             this.loadError = response?.message ?? 'No data found or invalid schema.';
//           }
//         },
//         error: (err) => {
//           this.invoice = null;
//           this.loadError = "HTTP/API error (see browser/network console)";
//           console.error('API error:', err);
//         }
//       });
//   }

//   save() {
//     this.invoiceService.saveInvoice(this.filename, this.invoice)
//       .subscribe(res => alert('Saved!'));
//   }

//   addItem() {
//     if (this.invoice && this.invoice.Body && this.invoice.Body.ItemsList) {
//       this.invoice.Body.ItemsList.push({ Description: '', Qty: 0, Price: 0 });
//     }
//   }

//   removeItem(idx: number) {
//     if (this.invoice && this.invoice.Body && this.invoice.Body.ItemsList) {
//       this.invoice.Body.ItemsList.splice(idx, 1);
//     }
//   }
// }

// import { Component, Input, SimpleChanges, OnChanges } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { InvoiceService } from '../service/invoice.service';

// @Component({
//   selector: 'app-invoice-view-edit',
//   standalone: true,
//   templateUrl: './invoice-view-edit.html',
//   styleUrls: ['./invoice-view-edit.css'],
//   imports: [CommonModule, FormsModule]
// })
// export class InvoiceViewEdit implements OnChanges {
//   @Input() filename: string = '';
//   invoice: any = null;
//   loadError: string|null = null;
//   tabIndex: number = 0;
//   showModal = false;  // <---- modal control
//   public objectKeys = Object.keys;

//   constructor(private invoiceService: InvoiceService) {}

//   ngOnChanges(changes: SimpleChanges) {
//     if (changes['filename'] && this.filename) {
//       this.loadInvoice();
//     }
//   }

//   loadInvoice() {
//     this.invoiceService.getInvoice(this.filename)
//       .subscribe({
//         next: (response) => {
//           if (response && response.status === 'success' && response.invoice) {
//             this.invoice = response.invoice;
//             this.loadError = null;
//           } else {
//             this.invoice = null;
//             this.loadError = response?.message ?? 'No data found or invalid schema.';
//           }
//         },
//         error: (err) => {
//           this.invoice = null;
//           this.loadError = "HTTP/API error (see browser/network console)";
//           console.error('API error:', err);
//         }
//       });
//   }

//   save() {
//     this.invoiceService.saveInvoice(this.filename, this.invoice)
//       .subscribe(_ => this.showModal = false);
//   }

//   addItem() {
//     if (this.invoice && this.invoice.Body && this.invoice.Body.ItemsList) {
//       this.invoice.Body.ItemsList.push({ Description: '', Qty: 0, Price: 0 });
//     }
//   }

//   removeItem(idx: number) {
//     if (this.invoice && this.invoice.Body && this.invoice.Body.ItemsList) {
//       this.invoice.Body.ItemsList.splice(idx, 1);
//     }
//   }

//   hasTaxFieldsInTotals(): boolean {
//     if (!this.invoice?.Footer?.Totals) return false;
//     return Object.keys(this.invoice.Footer.Totals)
//       .some(k => k.toLowerCase().includes('gst') || k.toLowerCase().includes('tax'));
//   }

//   getTabTitle(tabIdx: number): string {
//     const map = ['Invoice Info', 'Items', 'Additional Info'];
//     return map[tabIdx] ?? '';
//   }
// }

import { Component, Input, SimpleChanges, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InvoiceService } from '../service/invoice.service';

@Component({
  selector: 'app-invoice-view-edit',
  standalone: true,
  templateUrl: './invoice-view-edit.html',
  styleUrls: ['./invoice-view-edit.css'],
  imports: [CommonModule, FormsModule]
})
export class InvoiceViewEdit implements OnChanges {
  @Input() filename: string = '';
  invoice: any = null;
  loadError: string|null = null;
  tabIndex: number = 0;
  showModal = false;

  readonly buyerFields = ['LegalName', 'Add1', 'Add2', 'Location', 'Pin', 'StateCode', 'TradeName'];
  readonly sellerFields = ['LegalName', 'TradeName'];
  readonly summaryFields = ['AmountDue', 'SubTotal', 'TotalAmount'];
  public objectKeys = Object.keys;

  newAdditionalKey: string = '';
  newAdditionalValue: string = '';

  constructor(private invoiceService: InvoiceService) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['filename'] && this.filename) {
      this.invoice = null;
      this.loadInvoice();
    }
  }

  loadInvoice() {
    this.invoiceService.getInvoice(this.filename)
      .subscribe({
        next: (response) => {
          if (response && response.status === 'success' && response.invoice) {
            this.invoice = response.invoice;
            this.loadError = null;
          } else {
            this.invoice = null;
            this.loadError = response?.message ?? 'No data found or invalid schema.';
          }
        },
        error: (err) => {
          this.invoice = null;
          this.loadError = "HTTP/API error (see browser/network console)";
          console.error('API error:', err);
        }
      });
  }

  save() {
    this.invoiceService.saveInvoice(this.filename, this.invoice)
      .subscribe(_ => this.showModal = false);
  }

  addItem() {
    if (this.invoice?.Body?.ItemsList) {
      this.invoice.Body.ItemsList.push({ Description: '', Qty: 0, Price: 0 });
    }
  }

  removeItem(idx: number) {
    if (this.invoice?.Body?.ItemsList) {
      this.invoice.Body.ItemsList.splice(idx, 1);
    }
  }

  getAllTaxFields(): { key: string, value: any }[] {
    const fields: { key: string, value: any }[] = [];
    if (this.invoice?.Footer?.TaxDetails) {
      for (const [key, value] of Object.entries(this.invoice.Footer.TaxDetails)) {
        fields.push({ key, value });
      }
    }
    if (fields.length === 0 && this.invoice?.Footer?.Totals) {
      for (const [key, value] of Object.entries(this.invoice.Footer.Totals)) {
        if (/gst|tax|vat/i.test(key)) {
          fields.push({ key, value });
        }
      }
    }
    return fields;
  }

  getAdditionalFields(): { key: string, value: any }[] {
    const excluded = ['Totals', 'Terms', 'TaxDetails', 'Signatures'];
    const output: { key: string, value: any }[] = [];
    if (this.invoice?.Footer) {
      for (const [key, value] of Object.entries(this.invoice.Footer)) {
        if (!excluded.includes(key)) {
          output.push({ key, value });
        }
      }
    }
    return output;
  }

  addAdditionalField() {
    if (this.newAdditionalKey && this.invoice?.Footer) {
      this.invoice.Footer[this.newAdditionalKey] = this.newAdditionalValue;
      this.newAdditionalKey = '';
      this.newAdditionalValue = '';
    }
  }

  deleteAdditionalField(key: string) {
    if (this.invoice?.Footer && key in this.invoice.Footer) {
      delete this.invoice.Footer[key];
    }
  }

  getTabTitle(tabIdx: number): string {
    const map = ['Invoice Info', 'Items', 'Additional Info'];
    return map[tabIdx] ?? '';
  }

  ensureModalEditObjects() {
    if (!this.invoice) this.invoice = {};
    if (this.tabIndex === 0) {
      if (!this.invoice.Body) this.invoice.Body = {};
      if (!this.invoice.Body.BuyerAddress) this.invoice.Body.BuyerAddress = {};
      if (!this.invoice.Header) this.invoice.Header = {};
      if (!this.invoice.Header.Company) this.invoice.Header.Company = {};
      if (!this.invoice.Footer) this.invoice.Footer = {};
      if (!this.invoice.Footer.Totals) this.invoice.Footer.Totals = {};
      if (!this.invoice.Footer.TaxDetails) this.invoice.Footer.TaxDetails = {};
    }
    if (this.tabIndex === 1) {
      if (!this.invoice.Body) this.invoice.Body = {};
      if (!this.invoice.Body.ItemsList) this.invoice.Body.ItemsList = [];
    }
    if (this.tabIndex === 2) {
      if (!this.invoice.Footer) this.invoice.Footer = {};
    }
  }
}
