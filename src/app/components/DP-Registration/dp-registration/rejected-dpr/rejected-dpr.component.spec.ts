import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectedDPRComponent } from './rejected-dpr.component';

describe('RejectedDPRComponent', () => {
  let component: RejectedDPRComponent;
  let fixture: ComponentFixture<RejectedDPRComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejectedDPRComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectedDPRComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
