import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActiveDeliveryDetailsComponent } from './active-delivery-details.component';

describe('ActiveDeliveryDetailsComponent', () => {
  let component: ActiveDeliveryDetailsComponent;
  let fixture: ComponentFixture<ActiveDeliveryDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ActiveDeliveryDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ActiveDeliveryDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
