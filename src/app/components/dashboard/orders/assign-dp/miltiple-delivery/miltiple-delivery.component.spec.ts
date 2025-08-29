import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MiltipleDeliveryComponent } from './miltiple-delivery.component';

describe('MiltipleDeliveryComponent', () => {
  let component: MiltipleDeliveryComponent;
  let fixture: ComponentFixture<MiltipleDeliveryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MiltipleDeliveryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MiltipleDeliveryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
