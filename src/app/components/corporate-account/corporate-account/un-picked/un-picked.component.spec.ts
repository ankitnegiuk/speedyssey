import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnPickedComponent } from './un-picked.component';

describe('UnPickedComponent', () => {
  let component: UnPickedComponent;
  let fixture: ComponentFixture<UnPickedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnPickedComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UnPickedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
