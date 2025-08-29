import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DpGeoPositionComponent } from './dp-geo-position.component';

describe('DpGeoPositionComponent', () => {
  let component: DpGeoPositionComponent;
  let fixture: ComponentFixture<DpGeoPositionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DpGeoPositionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DpGeoPositionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
