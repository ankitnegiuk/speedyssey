import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReturnToAdminComponent } from './return-to-admin.component';

describe('ReturnToAdminComponent', () => {
  let component: ReturnToAdminComponent;
  let fixture: ComponentFixture<ReturnToAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReturnToAdminComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReturnToAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
