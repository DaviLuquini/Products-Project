import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonLinearComponent } from './button-linear.component';

describe('ButtonLinearComponent', () => {
  let component: ButtonLinearComponent;
  let fixture: ComponentFixture<ButtonLinearComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonLinearComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonLinearComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
