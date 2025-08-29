import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaypalAppealComponent } from './paypal-appeal.component';

describe('PaypalAppealComponent', () => {
  let component: PaypalAppealComponent;
  let fixture: ComponentFixture<PaypalAppealComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaypalAppealComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaypalAppealComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
