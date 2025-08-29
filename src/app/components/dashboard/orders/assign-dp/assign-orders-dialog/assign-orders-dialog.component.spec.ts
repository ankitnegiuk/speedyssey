import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignOrdersDialogComponent } from './assign-orders-dialog.component';

describe('AssignOrdersDialogComponent', () => {
  let component: AssignOrdersDialogComponent;
  let fixture: ComponentFixture<AssignOrdersDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssignOrdersDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssignOrdersDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
