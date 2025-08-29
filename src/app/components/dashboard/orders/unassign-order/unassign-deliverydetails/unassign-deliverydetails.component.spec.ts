import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnassignDeliverydetailsComponent } from './unassign-deliverydetails.component';

describe('UnassignDeliverydetailsComponent', () => {
  let component: UnassignDeliverydetailsComponent;
  let fixture: ComponentFixture<UnassignDeliverydetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnassignDeliverydetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UnassignDeliverydetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
