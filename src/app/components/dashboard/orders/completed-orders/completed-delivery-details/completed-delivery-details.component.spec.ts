import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletedDeliveryDetailsComponent } from './completed-delivery-details.component';

describe('CompletedDeliveryDetailsComponent', () => {
  let component: CompletedDeliveryDetailsComponent;
  let fixture: ComponentFixture<CompletedDeliveryDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompletedDeliveryDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompletedDeliveryDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
