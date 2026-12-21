import { Component, EventEmitter, Output } from '@angular/core';
import { WhyInvisShieldCards } from './why-invis-shield-cards';

@Component({
  selector: 'app-why-invis-shield',
  standalone: true,
  imports: [WhyInvisShieldCards],
  templateUrl: './why-invis-shield.html',
  styleUrl: './why-invis-shield.css',
})
export class WhyInvisShield {
  @Output() readonly visitRequested = new EventEmitter<void>();
}
