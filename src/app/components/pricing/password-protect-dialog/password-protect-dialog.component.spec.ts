import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordProtectDialogComponent } from './password-protect-dialog.component';

describe('PasswordProtectDialogComponent', () => {
  let component: PasswordProtectDialogComponent;
  let fixture: ComponentFixture<PasswordProtectDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PasswordProtectDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PasswordProtectDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
