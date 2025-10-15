import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceViewEdit } from './invoice-view-edit';

describe('InvoiceViewEdit', () => {
  let component: InvoiceViewEdit;
  let fixture: ComponentFixture<InvoiceViewEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvoiceViewEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvoiceViewEdit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
