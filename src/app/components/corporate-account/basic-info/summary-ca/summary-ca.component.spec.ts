import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SummaryCAComponent } from './summary-ca.component';

describe('SummaryCAComponent', () => {
  let component: SummaryCAComponent;
  let fixture: ComponentFixture<SummaryCAComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SummaryCAComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SummaryCAComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
