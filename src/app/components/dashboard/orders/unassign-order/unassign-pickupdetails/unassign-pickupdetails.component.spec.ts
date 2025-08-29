import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnassignPickupdetailsComponent } from './unassign-pickupdetails.component';

describe('UnassignPickupdetailsComponent', () => {
  let component: UnassignPickupdetailsComponent;
  let fixture: ComponentFixture<UnassignPickupdetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnassignPickupdetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UnassignPickupdetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
