import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NonregisteredReviewComponent } from './nonregistered-review.component';

describe('NonregisteredReviewComponent', () => {
  let component: NonregisteredReviewComponent;
  let fixture: ComponentFixture<NonregisteredReviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NonregisteredReviewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NonregisteredReviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
