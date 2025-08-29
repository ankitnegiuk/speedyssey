import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingDPOComponent } from './pending-dpo.component';

describe('PendingDPOComponent', () => {
  let component: PendingDPOComponent;
  let fixture: ComponentFixture<PendingDPOComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PendingDPOComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingDPOComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
