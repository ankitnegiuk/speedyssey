import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovedDPOComponent } from './approved-dpo.component';

describe('ApprovedDPOComponent', () => {
  let component: ApprovedDPOComponent;
  let fixture: ComponentFixture<ApprovedDPOComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ApprovedDPOComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovedDPOComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
