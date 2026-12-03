import { Injectable, effect, inject, signal, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { TRANSLATIONS, TranslationKey } from './translations';

export type Lang = 'fr' | 'en';

export const LANGS: Lang[] = ['fr', 'en'];
export const DEFAULT_LANG: Lang = 'fr';

const STORAGE_KEY = 'hd-lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private document = inject(DOCUMENT);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /**
   * Always starts with the default language, on the server and in the browser,
   * so hydration sees the same text the server rendered. The saved language is
   * applied afterwards by `restore()`.
   */
  lang = signal<Lang>(DEFAULT_LANG);

  constructor() {
    effect(() => {
      const lang = this.lang();
      this.document.documentElement.setAttribute('lang', lang);
    });
  }

  /** Applies the saved language, or the browser's one on a first visit. Browser only. */
  restore() {
    if (!this.isBrowser) return;
    let saved: string | null = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch { /* storage unavailable */ }
    if (saved === 'fr' || saved === 'en') {
      this.lang.set(saved);
    } else {
      const nav = (navigator.language || '').toLowerCase();
      this.lang.set(nav.startsWith('fr') || !nav ? 'fr' : 'en');
    }
  }

  set(lang: Lang) {
    this.lang.set(lang);
    if (this.isBrowser) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* storage unavailable */ }
    }
  }

  toggle() {
    this.set(this.lang() === 'fr' ? 'en' : 'fr');
  }

  /** Translates a UI string; `{name}` placeholders are filled from `params`. */
  t(key: TranslationKey, params?: Record<string, string | number>): string {
    let text: string = TRANSLATIONS[this.lang()][key] ?? TRANSLATIONS[DEFAULT_LANG][key] ?? key;
    if (params) {
      for (const [name, value] of Object.entries(params)) {
        text = text.split(`{${name}}`).join(String(value));
      }
    }
    return text;
  }

  /**
   * Picks the localized value of an editable content entry (homepage content from the API):
   * `<key>` holds the French text, `<key>_en` the English one. Falls back to the other
   * language, then to `fallback`.
   */
  content(content: Record<string, string>, key: string, fallback = ''): string {
    const fr = content[key]?.trim();
    const en = content[`${key}_en`]?.trim();
    const value = this.lang() === 'en' ? (en || fr) : (fr || en);
    return value || fallback;
  }
}
