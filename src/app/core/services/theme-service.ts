import { DOCUMENT, effect, inject, Injectable, signal } from '@angular/core';
import { Theme } from '../../shared/types';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private static readonly THEME_KEY = 'app-theme';

  private readonly currentTheme = signal<Theme>(this.getInitialTheme());
  readonly theme = this.currentTheme.asReadonly();

  constructor() {
    effect(() => {
      const theme: Theme = this.currentTheme();
      this.applyTheme(theme);
    });
  }

  private getInitialTheme(): Theme {
    const themeSaved: string | null = localStorage.getItem(ThemeService.THEME_KEY);

    if (themeSaved === 'light' || themeSaved === 'dark') {
      return themeSaved;
    }

    const isDarkSystem: boolean = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (isDarkSystem) {
      return 'dark';
    }

    return 'light';
  }

  private applyTheme(theme: Theme): void {
    const htmlElement = this.document.documentElement;
    htmlElement.setAttribute('data-theme', theme);
  }

  changeTheme() {
    this.currentTheme.update((prev) => (prev === 'dark' ? 'light' : 'dark'));
    localStorage.setItem(ThemeService.THEME_KEY, this.currentTheme());
  }
}
