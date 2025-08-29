import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DpCalenderComponent } from './dp-calender.component';

describe('DpCalenderComponent', () => {
  let component: DpCalenderComponent;
  let fixture: ComponentFixture<DpCalenderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DpCalenderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DpCalenderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
