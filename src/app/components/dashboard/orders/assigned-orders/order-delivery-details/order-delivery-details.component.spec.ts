import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderDeliveryDetailsComponent } from './order-delivery-details.component';

describe('OrderDeliveryDetailsComponent', () => {
  let component: OrderDeliveryDetailsComponent;
  let fixture: ComponentFixture<OrderDeliveryDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderDeliveryDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderDeliveryDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
