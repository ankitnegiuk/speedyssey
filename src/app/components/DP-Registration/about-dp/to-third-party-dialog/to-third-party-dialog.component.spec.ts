import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToThirdPartyDialogComponent } from './to-third-party-dialog.component';

describe('ToThirdPartyDialogComponent', () => {
  let component: ToThirdPartyDialogComponent;
  let fixture: ComponentFixture<ToThirdPartyDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ToThirdPartyDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ToThirdPartyDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
