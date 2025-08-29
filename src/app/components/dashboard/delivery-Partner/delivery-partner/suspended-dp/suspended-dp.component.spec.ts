import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuspendedDPComponent } from './suspended-dp.component';

describe('SuspendedDPComponent', () => {
  let component: SuspendedDPComponent;
  let fixture: ComponentFixture<SuspendedDPComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SuspendedDPComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SuspendedDPComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
