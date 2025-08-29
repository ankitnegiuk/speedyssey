import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DpStatusComponent } from './dp-status.component';

describe('DpStatusComponent', () => {
  let component: DpStatusComponent;
  let fixture: ComponentFixture<DpStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DpStatusComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DpStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
