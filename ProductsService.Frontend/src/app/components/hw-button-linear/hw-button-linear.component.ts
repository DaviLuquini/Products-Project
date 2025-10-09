import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hw-button-linear',
  imports: [CommonModule],
  templateUrl: './hw-button-linear.component.html',
  styleUrl: './hw-button-linear.component.scss'
})
export class HwButtonLinearComponent {
  @Input() customStyle!: string;
  @Input() disableGradient: boolean = false;
}
