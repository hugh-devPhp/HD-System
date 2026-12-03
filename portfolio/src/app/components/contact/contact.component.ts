import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../services/translate.pipe';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: "./contact.component.html",
  styleUrls: ["./contact.component.scss"]
})
export class ContactComponent {
  /** Already localized by the parent page */
  @Input() message = '';
  @Input() email = 'contact@hugues-devallois.com';
  @Input() whatsapp = '+33600000000';

  get year() { return new Date().getFullYear(); }
  get whatsappLink() { return `https://wa.me/${this.whatsapp.replace(/\D/g, '')}`; }
}
