import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {

  @Input() title: string = '';
  @Input() description: string = '';
  @Input() icon: string = '';
  @Input() navigateTo: string = '';
  @Input() variant: 'dashboard' | 'buildings' | 'complaints' | 'resources' = 'dashboard';
  @Output() clickEvent = new EventEmitter<void>();

  #router = inject(Router);

 navigateToDetails() {
  console.log('navigateTo:', this.navigateTo);

  if (!this.navigateTo) return;

  this.#router.navigateByUrl(this.navigateTo);
}


}
