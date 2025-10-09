import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HwButtonLinearComponent } from './hw-button-linear.component';

describe('HwButtonLinearComponent', () => {
  let component: HwButtonLinearComponent;
  let fixture: ComponentFixture<HwButtonLinearComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HwButtonLinearComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HwButtonLinearComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
