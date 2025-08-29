import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfflineDpComponent } from './offline-dp.component';

describe('OfflineDpComponent', () => {
  let component: OfflineDpComponent;
  let fixture: ComponentFixture<OfflineDpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfflineDpComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OfflineDpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
