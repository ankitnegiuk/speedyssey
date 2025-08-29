import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutDpComponent } from './about-dp.component';

describe('AboutDpComponent', () => {
  let component: AboutDpComponent;
  let fixture: ComponentFixture<AboutDpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AboutDpComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutDpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
