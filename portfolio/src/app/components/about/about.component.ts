import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../services/translate.pipe';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: "./about.component.html",
  styleUrls: ["./about.component.scss"]
})
export class AboutComponent {
  /** Already localized by the parent page */
  @Input() aboutText = '';

  get formattedText(): string {
    return this.aboutText
      .split('\n\n')
      .map(p => `<p>${p}</p>`)
      .join('');
  }
}
