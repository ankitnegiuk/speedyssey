import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignDPComponent } from './assign-dp.component';

describe('AssignDPComponent', () => {
  let component: AssignDPComponent;
  let fixture: ComponentFixture<AssignDPComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssignDPComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssignDPComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
