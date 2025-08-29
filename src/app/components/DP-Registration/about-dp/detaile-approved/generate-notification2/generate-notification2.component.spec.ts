import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateNotification2Component } from './generate-notification2.component';

describe('GenerateNotification2Component', () => {
  let component: GenerateNotification2Component;
  let fixture: ComponentFixture<GenerateNotification2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GenerateNotification2Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenerateNotification2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
