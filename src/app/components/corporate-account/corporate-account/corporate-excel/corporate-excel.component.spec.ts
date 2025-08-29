import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorporateExcelComponent } from './corporate-excel.component';

describe('CorporateExcelComponent', () => {
  let component: CorporateExcelComponent;
  let fixture: ComponentFixture<CorporateExcelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CorporateExcelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CorporateExcelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
