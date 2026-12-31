import { Component, inject, signal, WritableSignal } from '@angular/core';
import {
  AcabamentoFormData,
  AcabamentoFormModel,
  AcabamentoRequestDto,
  AcabamentoResponseDto,
} from '../acabamento-models';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { AcabamentoService } from '../acabamento-service';
import { form, max, min, required, submit, FormField } from '@angular/forms/signals';
import { isValidNumber } from '../../../core/utils/number-util';
import { extractHttpErrorMessage } from '../../../core/utils/http-error-util';
import { Modal } from '../../../shared/components/modal';
import { FieldWrapper } from '../../../shared/components/field-wrapper';
import { Button } from '../../../shared/components/button';
import { FormInput } from '../../../shared/directives/form-input';

@Component({
  selector: 'app-acabamento-form-modal',
  imports: [Modal, FormField, Button, FieldWrapper, FormInput],
  templateUrl: './acabamento-form-modal.html',
})
export class AcabamentoFormModal {
  protected readonly errorMessage: WritableSignal<string> = signal('');
  protected readonly isSaving = signal(false);
  private readonly data = inject<AcabamentoFormData | null>(DIALOG_DATA, { optional: true });
  private readonly isUpdateMode: boolean = !!this.data?.acabamento;
  protected readonly modalTitle: string = this.isUpdateMode
    ? 'Editar valor da hora trabalhada'
    : 'Novo valor da hora trabalhada';
  protected readonly buttonLabel: string = this.isUpdateMode ? 'Salvar' : 'Adicionar';

  constructor(
    private readonly dialogRef: DialogRef<AcabamentoResponseDto>,
    private readonly acabamentoService: AcabamentoService,
  ) {}

  private readonly acabamentoModel = signal<AcabamentoFormModel>({
    valorHora: this.data?.acabamento?.valorHora ?? null,
  });

  protected readonly acabamentoForm = form(this.acabamentoModel, (path) => {
    required(path.valorHora, { message: 'O valor da hora trabalhada é obrigatório.' });

    min(path.valorHora, 0.01, {
      message: 'O valor da hora trabalhada deve ser maior do que zero.',
    });
    max(path.valorHora, 999.99, {
      message: 'O valor da hora trabalhada deve ser no máximo R$ 999,99.',
    });
  });

  private readonly defaultErrorMessage: string = this.isUpdateMode
    ? 'Erro inesperado ao atualizar o valor da hora trabalhada.'
    : 'Erro inesperado ao adicionar o valor da hora trabalhada.';

  protected async salvar(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.errorMessage.set('');

    await submit(this.acabamentoForm, async (form) => {
      const { valorHora } = form().value();

      if (!isValidNumber(valorHora)) {
        this.errorMessage.set('Preencha o valor da hora trabalhada com um valor numérico válido.');
        return;
      }

      this.isSaving.set(true);
      this.dialogRef.disableClose = true;

      const payload: AcabamentoRequestDto = {
        valorHora,
      };

      this.acabamentoService.upsertAcabamento(payload).subscribe({
        next: (acabamento) => {
          this.isSaving.set(false);
          this.dialogRef.close(acabamento);
        },
        error: (error) => {
          this.isSaving.set(false);
          this.dialogRef.disableClose = false;
          this.errorMessage.set(extractHttpErrorMessage(error, this.defaultErrorMessage));
        },
      });
    });
  }

  protected cancelar(): void {
    if (this.isSaving()) return;
    this.dialogRef.close();
  }
}
