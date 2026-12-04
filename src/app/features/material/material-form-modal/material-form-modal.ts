import { Component, signal, WritableSignal } from '@angular/core';
import { Modal } from '../../../shared/components/modal';
import { DialogRef } from '@angular/cdk/dialog';
import { MaterialResponseDto } from '../material-models';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { MaterialService } from '../material-service';
import { extractHttpErrorMessage } from '../../../core/utils/http-error-util';

@Component({
  selector: 'app-material-form-modal',
  imports: [Modal, FormField],
  templateUrl: './material-form-modal.html',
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
