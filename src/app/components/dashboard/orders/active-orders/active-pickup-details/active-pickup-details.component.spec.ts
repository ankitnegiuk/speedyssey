import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivePickupDetailsComponent } from './active-pickup-details.component';

describe('ActivePickupDetailsComponent', () => {
  let component: ActivePickupDetailsComponent;
  let fixture: ComponentFixture<ActivePickupDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ActivePickupDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ActivePickupDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
