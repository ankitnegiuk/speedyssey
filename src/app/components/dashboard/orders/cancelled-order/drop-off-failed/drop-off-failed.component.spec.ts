import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DropOffFailedComponent } from './drop-off-failed.component';

describe('DropOffFailedComponent', () => {
  let component: DropOffFailedComponent;
  let fixture: ComponentFixture<DropOffFailedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DropOffFailedComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DropOffFailedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
