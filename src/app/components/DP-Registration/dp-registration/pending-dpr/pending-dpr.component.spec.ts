import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingDPRComponent } from './pending-dpr.component';

describe('PendingDPRComponent', () => {
  let component: PendingDPRComponent;
  let fixture: ComponentFixture<PendingDPRComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PendingDPRComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingDPRComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
