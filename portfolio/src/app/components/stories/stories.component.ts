import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../services/translate.pipe';
import { TranslationKey } from '../../services/translations';
import { RouterLink } from '@angular/router';
import { Writing } from '../../services/portfolio-api.service';

@Component({
  selector: 'app-stories',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: "./stories.component.html",
  styleUrls: ["./stories.component.scss"]
})
export class StoriesComponent {
  @Input() set writings(val: Writing[]) {
    this._writings = val;
  }
  get writings() { return this._writings; }
  private _writings: Writing[] = [];

  activeFilter = signal<string>('all');

  types: Writing['type'][] = ['film_idea', 'script', 'synopsis', 'article'];

  frames = Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, '0'));

  get filteredWritings(): Writing[] {
    const f = this.activeFilter();
    return f === 'all' ? this._writings : this._writings.filter(w => w.type === f);
  }

  setFilter(type: string) { this.activeFilter.set(type); }

  typeKey(type: Writing['type']): TranslationKey {
    return `type.${type}`;
  }

  pluralKey(type: Writing['type']): TranslationKey {
    return `type.${type}.plural`;
  }

  statusKey(status: Writing['status']): TranslationKey {
    return `status.${status}`;
  }
}
