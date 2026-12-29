import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { Modal } from '../../../shared/components/modal';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { FilamentoFormData, FilamentoFormModel, FilamentoResponseDto } from '../filamento-models';
import { FieldWrapper } from '../../../shared/components/field-wrapper';
import { FormInput } from '../../../shared/directives/form-input';
import { form, FormField, max, min, required, submit } from '@angular/forms/signals';
import { Button } from '../../../shared/components/button';
import { FilamentoService } from '../filamento-service';
import { extractHttpErrorMessage } from '../../../core/utils/http-error-util';
import { MaterialService } from '../../material/material-service';
import { MaterialResponseDto } from '../../material/material-models';
import { isValidNumber } from '../../../core/utils/number-util';

@Component({
  selector: 'app-filamento-form-modal',
  imports: [Modal, FormField, Button, FieldWrapper, FormInput],
  templateUrl: './filamento-form-modal.html',
})
export class FilamentoFormModal implements OnInit {
  protected readonly errorMessage: WritableSignal<string> = signal('');
  protected readonly isSaving = signal(false);
  protected readonly data = inject<FilamentoFormData | null>(DIALOG_DATA, { optional: true });
  private readonly isUpdateMode: boolean = !!this.data?.filamento;
  protected readonly materiais = signal<MaterialResponseDto[]>([]);

  protected readonly modalTitle: string = this.isUpdateMode
    ? `Editar: ${this.data?.filamento?.descricao ?? ''}`
    : 'Novo filamento';
  protected readonly buttonLabel: string = this.isUpdateMode ? 'Salvar' : 'Adicionar';

  constructor(
    private readonly dialogRef: DialogRef<FilamentoResponseDto>,
    private readonly filamentoService: FilamentoService,
    private readonly materialService: MaterialService,
  ) {}

  ngOnInit(): void {
    this.loadMateriais();
  }

  private loadMateriais(): void {
    this.materialService.listMaterials().subscribe({
      next: (materiais) => {
        this.materiais.set(materiais);
      },
      error: (error) => {
        this.errorMessage.set(
          extractHttpErrorMessage(error, 'Erro inesperado ao carregar os materiais.'),
        );
      },
    });
  }

  private readonly filamentoModel = signal<FilamentoFormModel>({
    cor: this.data?.filamento?.cor ?? '',
    precoKg: this.data?.filamento?.precoKg ?? null,
    uuidMaterial: this.data?.filamento?.material.uuid ?? '',
  });

  protected readonly filamentoForm = form(this.filamentoModel, (path) => {
    required(path.cor, { message: 'A cor do filamento é obrigatória.' });
    required(path.precoKg, { message: 'O preço do filamento é obrigatório.' });
    required(path.uuidMaterial, { message: 'O material do filamento é obrigatório.' });

    min(path.precoKg, 0.01, { message: 'O preço do filamento deve ser maior do que zero.' });
    max(path.precoKg, 999.99, {
      message: 'O preço deve ser de no máximo R$ 999,99.',
    });
  });

  private readonly defaultErrorMessage: string = this.isUpdateMode
    ? 'Erro inesperado ao atualizar o filamento.'
    : 'Erro inesperado ao criar o filamento.';

  protected async salvar(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.errorMessage.set('');

    await submit(this.filamentoForm, async (form) => {
      const { cor, precoKg, uuidMaterial } = form().value();

      if (!isValidNumber(precoKg)) {
        this.errorMessage.set('O preço do filamento deve ser um número válido.');
        return;
      }

      this.isSaving.set(true);
      this.dialogRef.disableClose = true;

      const payload = {
        cor: cor.trim(),
        precoKg,
        uuidMaterial,
      };
      const uuid = this.data?.filamento?.uuid;

      const request$ =
        this.isUpdateMode && uuid
          ? this.filamentoService.updateFilamento(uuid, payload)
          : this.filamentoService.createFilamento(payload);

      request$.subscribe({
        next: (filamento) => {
          this.isSaving.set(false);
          this.dialogRef.close(filamento);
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
