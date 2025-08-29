import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickUpFailedComponent } from './pick-up-failed.component';

describe('PickUpFailedComponent', () => {
  let component: PickUpFailedComponent;
  let fixture: ComponentFixture<PickUpFailedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PickUpFailedComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PickUpFailedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
