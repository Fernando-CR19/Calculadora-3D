import { Component, inject, signal, WritableSignal } from '@angular/core';
import {
  EnergiaFormData,
  EnergiaFormModel,
  EnergiaRequestDto,
  EnergiaResponseDto,
} from '../energia-models';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { EnergiaService } from '../energia-service';
import { form, FormField, max, min, required, submit } from '@angular/forms/signals';
import { Modal } from '../../../shared/components/modal';
import { Button } from '../../../shared/components/button';
import { FieldWrapper } from '../../../shared/components/field-wrapper';
import { FormInput } from '../../../shared/directives/form-input';
import { isValidNumber } from '../../../core/utils/number-util';
import { extractHttpErrorMessage } from '../../../core/utils/http-error-util';

@Component({
  selector: 'app-energia-form-modal',
  imports: [Modal, FormField, Button, FieldWrapper, FormInput],
  templateUrl: './energia-form-modal.html',
})
export class EnergiaFormModal {
  protected readonly errorMessage: WritableSignal<string> = signal('');
  protected readonly isSaving = signal(false);
  private readonly data = inject<EnergiaFormData | null>(DIALOG_DATA, { optional: true });
  private readonly isUpdateMode: boolean = !!this.data?.energia;
  protected readonly modalTitle: string = this.isUpdateMode ? 'Editar fatura' : 'Nova fatura';
  protected readonly buttonLabel: string = this.isUpdateMode ? 'Salvar' : 'Adicionar';

  constructor(
    private readonly dialogRef: DialogRef<EnergiaResponseDto>,
    private readonly energiaService: EnergiaService,
  ) {}

  private readonly energiaModel = signal<EnergiaFormModel>({
    valorFatura: this.data?.energia?.valorFatura ?? null,
    consumoKwh: this.data?.energia?.consumoKwh ?? null,
  });

  protected readonly energiaForm = form(this.energiaModel, (path) => {
    required(path.valorFatura, { message: 'O valor da fatura é obrigatório.' });
    required(path.consumoKwh, { message: 'O consumo de kWh é obrigatório.' });

    max(path.valorFatura, 999.99, {
      message: 'O valor da fatura deve ser de no máximo R$ 999,99.',
    });
    min(path.valorFatura, 0.01, {
      message: 'O valor da fatura deve ser maior do que zero.',
    });
    min(path.consumoKwh, 1, { message: 'O consumo de kWh deve ser maior do que zero.' });
  });

  private readonly defaultErrorMessage: string = this.isUpdateMode
    ? 'Erro inesperado ao atualizar a fatura de energia.'
    : 'Erro inesperado ao adicionar a fatura de energia.';

  protected async salvar(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.errorMessage.set('');

    await submit(this.energiaForm, async (form) => {
      const { valorFatura, consumoKwh } = form().value();

      if (!isValidNumber(valorFatura) || !isValidNumber(consumoKwh)) {
        this.errorMessage.set('Preencha os campos numéricos com valores válidos.');
        return;
      }

      this.isSaving.set(true);
      this.dialogRef.disableClose = true;

      const payload: EnergiaRequestDto = {
        valorFatura,
        consumoKwh,
      };

      this.energiaService.upsertEnergia(payload).subscribe({
        next: (energia) => {
          this.isSaving.set(false);
          this.dialogRef.close(energia);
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
