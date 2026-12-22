import { Component, input, output } from '@angular/core';
import { IconButton } from './icon-button';
import { provideIcons } from '@ng-icons/core';
import { matDeleteOutline, matEditOutline } from '@ng-icons/material-symbols/outline';

@Component({
  selector: 'li[app-list-item]',
  imports: [IconButton],
  providers: [provideIcons({ matEditOutline, matDeleteOutline })],
  template: `
    <span class="pl-1">
      <ng-content></ng-content>
    </span>
    <div class="flex justify-between gap-1">
      <ng-content select="[extra-action]"></ng-content>
      <button
        app-icon-button
        icon="matEditOutline"
        variant="surface"
        [aria-label]="'Editar ' + descricao()"
        (click)="editar.emit()"
      ></button>
      <button
        app-icon-button
        class="text-error"
        icon="matDeleteOutline"
        variant="surface"
        [aria-label]="'Excluir ' + descricao()"
        (click)="excluir.emit()"
      ></button>
    </div>
  `,
  host: {
    class: 'flex items-center justify-between bg-surface text-on-surface rounded p-1',
  },
})
export class ListItem {
  readonly descricao = input.required<string>();
  readonly editar = output<void>();
  readonly excluir = output<void>();
}
