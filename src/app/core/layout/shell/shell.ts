import { Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { IconType, provideIcons } from '@ng-icons/core';
import {
  matMenuOutline,
  matLightModeOutline,
  matAccountCircleOutline,
  matCloseOutline,
  matDarkModeOutline,
} from '@ng-icons/material-symbols/outline';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { AuthService } from '../../services/auth-service';
import { IconButton } from '../../../shared/components/icon-button';
import { ThemeService } from '../../services/theme-service';
import { MenuItem } from './shell-models';

@Component({
  imports: [
    RouterOutlet,
    CdkMenu,
    CdkMenuItem,
    CdkMenuTrigger,
    RouterLink,
    RouterLinkActive,
    IconButton,
  ],
  selector: 'app-shell',
  templateUrl: './shell.html',
  providers: [
    provideIcons({
      matMenuOutline,
      matLightModeOutline,
      matDarkModeOutline,
      matAccountCircleOutline,
      matCloseOutline,
    }),
  ],
  host: {
    '(document:keydown.escape)': 'closeMenuAndRestoreFocus()',
    class: 'flex flex-col min-h-dvh bg-page text-on-page',
  },
})
export class Shell {
  protected readonly telas: MenuItem[] = [
    { nome: 'Orçamento', exact: true, path: '/app' },
    { nome: 'Materiais', path: '/app/materiais' },
    { nome: 'Filamentos', path: '/app/filamentos' },
    { nome: 'Impressoras', path: '/app/impressoras' },
    { nome: 'Energia', path: '/app/energia' },
    { nome: 'Acabamento', path: '/app/acabamento' },
  ];
  protected readonly isMenuOpen = signal(false);
  private readonly menuButton = viewChild('menuButton', {
    read: ElementRef<HTMLButtonElement>,
  });
  protected readonly themeIcon = computed<IconType>(() =>
    this.themeService.theme() === 'dark' ? 'matDarkModeOutline' : 'matLightModeOutline',
  );
  protected readonly themeAriaLabel = computed<string>(() =>
    this.themeService.theme() === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro',
  );

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
    private readonly themeService: ThemeService,
  ) {}

  protected toggleMenuState(): void {
    this.isMenuOpen.update((state) => !state);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  protected closeMenuAndRestoreFocus(): void {
    if (!this.isMenuOpen()) return;

    this.closeMenu();
    this.menuButton()?.nativeElement.focus();
  }

  protected logout(): void {
    this.authService.removeToken();
    this.router.navigate(['/login']);
  }

  protected toggleTheme(): void {
    this.themeService.changeTheme();
  }
}
