import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaitingForResolution1Component } from './waiting-for-resolution1.component';

describe('WaitingForResolution1Component', () => {
  let component: WaitingForResolution1Component;
  let fixture: ComponentFixture<WaitingForResolution1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WaitingForResolution1Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WaitingForResolution1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
