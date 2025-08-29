import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletedPickupDetailsComponent } from './completed-pickup-details.component';

describe('CompletedPickupDetailsComponent', () => {
  let component: CompletedPickupDetailsComponent;
  let fixture: ComponentFixture<CompletedPickupDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompletedPickupDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompletedPickupDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
