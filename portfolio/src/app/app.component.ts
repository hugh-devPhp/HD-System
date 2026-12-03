import { Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { I18nService } from './services/i18n.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  // The navbar depends on the saved theme (localStorage): render it client-side only
  template: `
    <app-navbar ngSkipHydration></app-navbar>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
})
export class AppComponent {
  constructor() {
    // The server renders the default language: switch to the saved one once hydrated
    const i18n = inject(I18nService);
    afterNextRender(() => i18n.restore());
  }
}
