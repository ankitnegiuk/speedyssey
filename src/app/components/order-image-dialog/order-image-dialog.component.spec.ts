import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderImageDialogComponent } from './order-image-dialog.component';

describe('OrderImageDialogComponent', () => {
  let component: OrderImageDialogComponent;
  let fixture: ComponentFixture<OrderImageDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderImageDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderImageDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
