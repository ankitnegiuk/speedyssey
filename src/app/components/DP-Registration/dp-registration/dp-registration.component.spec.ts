import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DpRegistrationComponent } from './dp-registration.component';

describe('DpRegistrationComponent', () => {
  let component: DpRegistrationComponent;
  let fixture: ComponentFixture<DpRegistrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DpRegistrationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DpRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
