import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContinueWithEmailDialogComponent } from './continue-with-email-dialog.component';

describe('ContinueWithEmailDialogComponent', () => {
  let component: ContinueWithEmailDialogComponent;
  let fixture: ComponentFixture<ContinueWithEmailDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContinueWithEmailDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContinueWithEmailDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
