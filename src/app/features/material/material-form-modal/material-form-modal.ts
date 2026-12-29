import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Modal } from '../../../shared/components/modal';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { MaterialFormData, MaterialResponseDto } from '../material-models';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { MaterialService } from '../material-service';
import { extractHttpErrorMessage } from '../../../core/utils/http-error-util';
import { Button } from '../../../shared/components/button';
import { FieldWrapper } from '../../../shared/components/field-wrapper';
import { FormInput } from '../../../shared/directives/form-input';

@Component({
  selector: 'app-material-form-modal',
  imports: [Modal, FormField, Button, FieldWrapper, FormInput],
  templateUrl: './material-form-modal.html',
})
export class MaterialFormModal {
  protected readonly errorMessage: WritableSignal<string> = signal('');
  protected readonly isSaving = signal(false);
  private readonly data = inject<MaterialFormData | null>(DIALOG_DATA, { optional: true });
  private readonly isUpdateMode: boolean = !!this.data?.material;

  protected readonly modalTitle: string = this.isUpdateMode
    ? `Editar: ${this.data?.material?.nome ?? ''}`
    : 'Novo material';
  protected readonly buttonLabel: string = this.isUpdateMode ? 'Salvar' : 'Adicionar';

  constructor(
    private readonly dialogRef: DialogRef<MaterialResponseDto>,
    private readonly materialService: MaterialService,
  ) {}

  private readonly materialModel = signal({
    nome: this.data?.material?.nome ?? '',
  });

  protected readonly materialForm = form(this.materialModel, (path) => {
    required(path.nome, { message: 'Nome do material é obrigatório.' });
  });

  private readonly defaultErrorMessage: string = this.isUpdateMode
    ? 'Erro inesperado ao atualizar o material.'
    : 'Erro inesperado ao criar o material.';

  protected async salvar(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.errorMessage.set('');

    await submit(this.materialForm, async (form) => {
      this.isSaving.set(true);
      this.dialogRef.disableClose = true;

      const payload = { nome: form().value().nome.trim() };
      const uuid = this.data?.material?.uuid;

      const request$ =
        this.isUpdateMode && uuid
          ? this.materialService.updateMaterial(uuid, payload)
          : this.materialService.createMaterial(payload);

      request$.subscribe({
        next: (material) => {
          this.isSaving.set(false);
          this.dialogRef.close(material);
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
