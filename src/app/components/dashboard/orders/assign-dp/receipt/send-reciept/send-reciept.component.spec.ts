import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SendRecieptComponent } from './send-reciept.component';

describe('SendRecieptComponent', () => {
  let component: SendRecieptComponent;
  let fixture: ComponentFixture<SendRecieptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SendRecieptComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SendRecieptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
