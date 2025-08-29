import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DpOnboardingComponent } from './dp-onboarding.component';

describe('DpOnboardingComponent', () => {
  let component: DpOnboardingComponent;
  let fixture: ComponentFixture<DpOnboardingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DpOnboardingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DpOnboardingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
