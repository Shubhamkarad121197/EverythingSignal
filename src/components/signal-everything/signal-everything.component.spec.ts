import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalEverythingComponent } from './signal-everything.component';

describe('SignalEverythingComponent', () => {
  let component: SignalEverythingComponent;
  let fixture: ComponentFixture<SignalEverythingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalEverythingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalEverythingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
