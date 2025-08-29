import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetaileApprovedComponent } from './detaile-approved.component';

describe('DetaileApprovedComponent', () => {
  let component: DetaileApprovedComponent;
  let fixture: ComponentFixture<DetaileApprovedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DetaileApprovedComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DetaileApprovedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
