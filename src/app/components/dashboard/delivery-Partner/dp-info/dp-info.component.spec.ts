import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DpInfoComponent } from './dp-info.component';

describe('DpInfoComponent', () => {
  let component: DpInfoComponent;
  let fixture: ComponentFixture<DpInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DpInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DpInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
