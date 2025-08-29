import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailRejectedComponent } from './detail-rejected.component';

describe('DetailRejectedComponent', () => {
  let component: DetailRejectedComponent;
  let fixture: ComponentFixture<DetailRejectedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DetailRejectedComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailRejectedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
