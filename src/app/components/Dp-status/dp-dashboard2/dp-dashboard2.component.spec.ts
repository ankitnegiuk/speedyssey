import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DpDashboard2Component } from './dp-dashboard2.component';

describe('DpDashboard2Component', () => {
  let component: DpDashboard2Component;
  let fixture: ComponentFixture<DpDashboard2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DpDashboard2Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DpDashboard2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
