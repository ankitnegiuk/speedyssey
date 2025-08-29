import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovedDPRComponent } from './approved-dpr.component';

describe('ApprovedDPRComponent', () => {
  let component: ApprovedDPRComponent;
  let fixture: ComponentFixture<ApprovedDPRComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ApprovedDPRComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovedDPRComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
