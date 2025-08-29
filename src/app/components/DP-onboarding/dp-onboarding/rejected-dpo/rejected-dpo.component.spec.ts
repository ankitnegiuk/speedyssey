import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectedDPOComponent } from './rejected-dpo.component';

describe('RejectedDPOComponent', () => {
  let component: RejectedDPOComponent;
  let fixture: ComponentFixture<RejectedDPOComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejectedDPOComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectedDPOComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
