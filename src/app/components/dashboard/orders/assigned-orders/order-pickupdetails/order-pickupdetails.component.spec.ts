import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderPickupdetailsComponent } from './order-pickupdetails.component';

describe('OrderPickupdetailsComponent', () => {
  let component: OrderPickupdetailsComponent;
  let fixture: ComponentFixture<OrderPickupdetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderPickupdetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderPickupdetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
