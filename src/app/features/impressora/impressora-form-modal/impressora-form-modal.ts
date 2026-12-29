import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject, signal, WritableSignal } from '@angular/core';
import {
  ImpressoraFormData,
  ImpressoraFormModel,
  ImpressoraRequestDto,
  ImpressoraResponseDto,
} from '../impressora-models';
import { ImpressoraService } from '../impressora-service';
import { form, FormField, max, min, required, submit } from '@angular/forms/signals';
import { extractHttpErrorMessage } from '../../../core/utils/http-error-util';
import { FormInput } from '../../../shared/directives/form-input';
import { FieldWrapper } from '../../../shared/components/field-wrapper';
import { Button } from '../../../shared/components/button';
import { Modal } from '../../../shared/components/modal';
import { isValidNumber } from '../../../core/utils/number-util';

@Component({
  selector: 'app-impressora-form-modal',
  imports: [Modal, FormField, Button, FieldWrapper, FormInput],
  templateUrl: './impressora-form-modal.html',
})
export class ImpressoraFormModal {
  protected readonly errorMessage: WritableSignal<string> = signal('');
  protected readonly isSaving = signal(false);
  private readonly data = inject<ImpressoraFormData | null>(DIALOG_DATA, { optional: true });
  private readonly isUpdateMode: boolean = !!this.data?.impressora;

  protected readonly modalTitle: string = this.isUpdateMode
    ? `Editar: ${this.data?.impressora?.nome ?? ''}`
    : 'Nova impressora';
  protected readonly buttonLabel: string = this.isUpdateMode ? 'Salvar' : 'Adicionar';

  constructor(
    private readonly dialogRef: DialogRef<ImpressoraResponseDto>,
    private readonly impressoraService: ImpressoraService,
  ) {}

  private readonly impressoraModel = signal<ImpressoraFormModel>({
    nome: this.data?.impressora?.nome ?? '',
    custoAquisicao: this.data?.impressora?.custoAquisicao ?? null,
    vidaUtilHoras: this.data?.impressora?.vidaUtilHoras ?? null,
    potenciaMediaAmsW: this.data?.impressora?.potenciaMediaAmsW ?? null,
  });

  protected readonly impressoraForm = form(this.impressoraModel, (path) => {
    required(path.nome, { message: 'O nome da impressora é obrigatório.' });
    required(path.custoAquisicao, { message: 'O preço da impressora é obrigatório.' });
    required(path.vidaUtilHoras, { message: 'A vida útil da impressora é obrigatória.' });
    required(path.potenciaMediaAmsW, { message: 'A potência média do AMS é obrigatória.' });

    min(path.custoAquisicao, 0.01, {
      message: 'O preço da impressora deve ser maior do que zero.',
    });
    min(path.vidaUtilHoras, 1, {
      message: 'A vida útil da impressora deve ser maior do que zero.',
    });
    min(path.potenciaMediaAmsW, 0, {
      message: 'A potência média do AMS não pode ser negativa.',
    });

    max(path.custoAquisicao, 99999.99, {
      message: 'O preço da impressora precisa ser no máximo R$ 99.999,99.',
    });
    max(path.potenciaMediaAmsW, 9999.99, {
      message: 'A potência média precisa ser no máximo 9.999,99 W.',
    });
  });

  private readonly defaultErrorMessage: string = this.isUpdateMode
    ? 'Erro inesperado ao atualizar as informações da impressora.'
    : 'Erro inesperado ao criar a impressora.';

  protected async salvar(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.errorMessage.set('');

    await submit(this.impressoraForm, async (form) => {
      const { nome, custoAquisicao, vidaUtilHoras, potenciaMediaAmsW } = form().value();

      if (
        !isValidNumber(custoAquisicao) ||
        !isValidNumber(vidaUtilHoras) ||
        !isValidNumber(potenciaMediaAmsW)
      ) {
        this.errorMessage.set('Preencha os campos numéricos com valores válidos.');
        return;
      }

      this.isSaving.set(true);
      this.dialogRef.disableClose = true;

      const payload: ImpressoraRequestDto = {
        nome: nome.trim(),
        custoAquisicao,
        vidaUtilHoras,
        potenciaMediaAmsW,
      };
      const uuid = this.data?.impressora?.uuid;

      const request$ =
        this.isUpdateMode && uuid
          ? this.impressoraService.updateImpressora(uuid, payload)
          : this.impressoraService.createImpressora(payload);

      request$.subscribe({
        next: (impressora) => {
          this.isSaving.set(false);
          this.dialogRef.close(impressora);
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
