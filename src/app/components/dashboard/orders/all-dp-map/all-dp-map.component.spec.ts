import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllDpMapComponent } from './all-dp-map.component';

describe('AllDpMapComponent', () => {
  let component: AllDpMapComponent;
  let fixture: ComponentFixture<AllDpMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllDpMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AllDpMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
