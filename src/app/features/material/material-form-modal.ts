import { Component, signal, WritableSignal } from '@angular/core';
import { Modal } from '../../shared/components/modal';
import { DialogRef } from '@angular/cdk/dialog';
import { MaterialResponseDto } from './material-models';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { MaterialService } from './material-service';
import { extractHttpErrorMessage } from '../../core/utils/http-error-util';

@Component({
  selector: 'app-material-form-modal',
  imports: [Modal, FormField],
  template: `
    <form (submit)="salvar($event)">
      <app-modal title="Novo material" (closed)="cancelar()">
        <div class="flex flex-col gap-2">
          <label for="nome" class="text-on-page">Nome:</label>
          <input
            [formField]="materialForm.nome"
            type="text"
            id="nome"
            class="border rounded-lg p-2 bg-input text-on-input"
            placeholder="Digite o nome do material"
          />
          @if (materialForm.nome().touched() && materialForm.nome().invalid()) {
            @for (error of materialForm.nome().errors(); track error.kind) {
              <span class="text-error">{{ error.message }}</span>
            }
          }
        </div>

        <ng-container modal-actions>
          <button
            type="button"
            class="rounded-lg bg-button text-on-button px-2 py-1 cursor-pointer lg:px-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-page focus-visible:ring-offset-2 focus-visible:ring-offset-page"
            (click)="cancelar()"
          >
            Cancelar
          </button>

          <button
            type="submit"
            class="rounded-lg bg-button text-on-button px-2 py-1 cursor-pointer lg:px-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-page focus-visible:ring-offset-2 focus-visible:ring-offset-page disabled:cursor-not-allowed disabled:opacity-50"
            [disabled]="isSaving()"
          >
            {{ isSaving() ? 'Salvando...' : 'Adicionar' }}
          </button>
        </ng-container>
        @if (errorMessage()) {
          <span role="alert" class="text-error text-center text-balance">
            {{ errorMessage() }}
          </span>
        }
      </app-modal>
    </form>
  `,
})
export class MaterialFormModal {
  protected readonly errorMessage: WritableSignal<string> = signal('');
  protected readonly isSaving = signal(false);

  constructor(
    private readonly dialogRef: DialogRef<MaterialResponseDto>,
    private readonly materialService: MaterialService,
  ) {}

  private readonly materialModel = signal({
    nome: '',
  });

  protected readonly materialForm = form(this.materialModel, (path) => {
    required(path.nome, { message: 'Nome do material é obrigatório.' });
  });

  protected async salvar(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.errorMessage.set('');

    await submit(this.materialForm, async (form) => {
      this.isSaving.set(true);

      this.materialService.createMaterial({ nome: form().value().nome.trim() }).subscribe({
        next: (materialCriado) => {
          this.isSaving.set(false);
          this.dialogRef.close(materialCriado);
        },
        error: (error) => {
          this.isSaving.set(false);
          this.errorMessage.set(
            extractHttpErrorMessage(error, 'Erro inesperado ao criar o material.'),
          );
        },
      });
    });
  }

  protected cancelar() {
    this.dialogRef.close();
  }
}
