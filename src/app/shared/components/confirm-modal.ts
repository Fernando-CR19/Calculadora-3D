import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Modal } from './modal';
import { ConfirmModalData } from '../interfaces';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { extractHttpErrorMessage } from '../../core/utils/http-error-util';
import { Button } from './button';

@Component({
  selector: 'app-confirm-modal',
  imports: [Modal, Button],
  template: ` <app-modal [title]="data.titulo" (closed)="cancelar()">
    <div class="flex flex-col gap-2">
      <p>{{ data.mensagem }}</p>
    </div>

    <ng-container modal-actions>
      <button
        app-button
        type="button"
        class="px-2 py-1"
        (click)="cancelar()"
        [disabled]="processando()"
      >
        Cancelar
      </button>

      <button
        app-button
        type="button"
        class="px-2 py-1"
        [variant]="data.variantConfirmar ?? 'destructive'"
        (click)="confirmar()"
        [disabled]="processando()"
      >
        {{
          processando()
            ? (data.textoProcessando ?? 'Excluindo...')
            : (data.textoConfirmar ?? 'Excluir')
        }}
      </button>
    </ng-container>

    @if (errorMessage()) {
      <span role="alert" class="text-error text-center text-balance">
        {{ errorMessage() }}
      </span>
    }
  </app-modal>`,
})
export class ConfirmModal {
  protected readonly data = inject<ConfirmModalData>(DIALOG_DATA);
  private readonly dialogRef = inject(DialogRef<boolean>);
  protected readonly processando = signal(false);
  protected readonly errorMessage: WritableSignal<string> = signal('');

  protected confirmar(): void {
    this.errorMessage.set('');
    this.processando.set(true);
    this.dialogRef.disableClose = true;

    this.data.acaoConfirmar().subscribe({
      next: () => {
        this.processando.set(false);
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.processando.set(false);
        this.dialogRef.disableClose = false;
        this.errorMessage.set(extractHttpErrorMessage(error, 'Não foi possível concluir a ação.'));
      },
    });
  }

  protected cancelar(): void {
    if (this.processando()) return;
    this.dialogRef.close(false);
  }
}
