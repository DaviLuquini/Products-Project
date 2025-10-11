import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button-linear',
  imports: [CommonModule],
  templateUrl: './button-linear.component.html',
  styleUrl: './button-linear.component.css'
})
export class ButtonLinearComponent {
  @Input() customStyle!: string;
}
