import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForgotVarifyComponent } from './forgot-varify.component';

describe('ForgotVarifyComponent', () => {
  let component: ForgotVarifyComponent;
  let fixture: ComponentFixture<ForgotVarifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ForgotVarifyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ForgotVarifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
