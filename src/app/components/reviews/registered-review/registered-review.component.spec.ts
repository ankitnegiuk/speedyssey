import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisteredReviewComponent } from './registered-review.component';

describe('RegisteredReviewComponent', () => {
  let component: RegisteredReviewComponent;
  let fixture: ComponentFixture<RegisteredReviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RegisteredReviewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegisteredReviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
