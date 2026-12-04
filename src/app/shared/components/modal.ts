import { Component, input, output } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { matCloseOutline } from '@ng-icons/material-symbols/outline';
import { IconButton } from './icon-button';

@Component({
  selector: 'app-modal',
  imports: [IconButton],
  providers: [provideIcons({ matCloseOutline })],
  template: `
    <div class="bg-page rounded-lg shadow-xl p-6 flex flex-col gap-4 text-on-page">
      <header class="flex items-center justify-between border-b pb-3">
        <h2 class="text-lg font-semibold">{{ title() }}</h2>
        <button
          app-icon-button
          icon="matCloseOutline"
          aria-label="Fechar"
          variant="surface"
          (click)="closed.emit()"
        ></button>
      </header>

      <div class="flex flex-col gap-3">
        <ng-content />
      </div>

      <footer class="flex justify-end lg:justify-between gap-2 pt-3  border-t">
        <ng-content select="[modal-actions]" />
      </footer>
    </div>
  `,
})
export class Modal {
  readonly title = input.required<string>();
  readonly closed = output<void>();
}
