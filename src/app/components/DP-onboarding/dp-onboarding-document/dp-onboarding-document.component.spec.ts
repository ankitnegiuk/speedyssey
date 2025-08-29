import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DpOnboardingDocumentComponent } from './dp-onboarding-document.component';

describe('DpOnboardingDocumentComponent', () => {
  let component: DpOnboardingDocumentComponent;
  let fixture: ComponentFixture<DpOnboardingDocumentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DpOnboardingDocumentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DpOnboardingDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
