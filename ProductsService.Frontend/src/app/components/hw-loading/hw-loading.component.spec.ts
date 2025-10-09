import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HwLoadingComponent } from './hw-loading.component';

describe('HwLoadingComponent', () => {
  let component: HwLoadingComponent;
  let fixture: ComponentFixture<HwLoadingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HwLoadingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HwLoadingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
