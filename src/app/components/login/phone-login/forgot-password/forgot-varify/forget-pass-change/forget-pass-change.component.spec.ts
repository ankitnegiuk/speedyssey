import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForgetPassChangeComponent } from './forget-pass-change.component';

describe('ForgetPassChangeComponent', () => {
  let component: ForgetPassChangeComponent;
  let fixture: ComponentFixture<ForgetPassChangeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ForgetPassChangeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ForgetPassChangeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
