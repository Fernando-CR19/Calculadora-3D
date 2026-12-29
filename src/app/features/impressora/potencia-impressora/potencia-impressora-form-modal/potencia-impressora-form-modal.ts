import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { form, FormField, max, min, required, submit } from '@angular/forms/signals';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { isValidNumber } from '../../../../core/utils/number-util';
import {
  PotenciaImpressoraFormData,
  PotenciaImpressoraFormModel,
  PotenciaImpressoraResponseDto,
} from '../potencia-impressora-models';
import { PotenciaImpressoraService } from '../potencia-impressora-service';
import { MaterialService } from '../../../material/material-service';
import { extractHttpErrorMessage } from '../../../../core/utils/http-error-util';
import { Modal } from '../../../../shared/components/modal';
import { Button } from '../../../../shared/components/button';
import { FieldWrapper } from '../../../../shared/components/field-wrapper';
import { FormInput } from '../../../../shared/directives/form-input';
import { MaterialResponseDto } from '../../../material/material-models';

@Component({
  selector: 'app-potencia-impressora-form-modal',
  imports: [Modal, FormField, Button, FieldWrapper, FormInput],
  templateUrl: './potencia-impressora-form-modal.html',
})
export class PotenciaImpressoraFormModal implements OnInit {
  protected readonly errorMessage: WritableSignal<string> = signal('');
  private readonly data = inject<PotenciaImpressoraFormData>(DIALOG_DATA);
  protected readonly isSaving = signal(false);
  protected readonly materiais = signal<MaterialResponseDto[]>([]);
  protected readonly isUpdateMode: boolean = !!this.data.potencia;

  protected readonly modalTitle: string = this.isUpdateMode
    ? `Editar potência: ${this.data.potencia?.material.nome ?? ''}`
    : 'Nova potência';
  protected readonly buttonLabel: string = this.isUpdateMode ? 'Salvar' : 'Adicionar';

  constructor(
    private readonly dialogRef: DialogRef<PotenciaImpressoraResponseDto>,
    private readonly potenciaImpressoraService: PotenciaImpressoraService,
    private readonly materialService: MaterialService,
  ) {}

  ngOnInit(): void {
    if (this.isUpdateMode) return;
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

  private readonly potenciaImpressoraModel = signal<PotenciaImpressoraFormModel>({
    uuidMaterial: this.data.potencia?.material.uuid ?? '',
    potenciaMediaW: this.data.potencia?.potenciaMediaW ?? null,
  });

  protected readonly potenciaImpressoraForm = form(this.potenciaImpressoraModel, (path) => {
    required(path.uuidMaterial, { message: 'O material é obrigatório.' });
    required(path.potenciaMediaW, { message: 'A potência média é obrigatória.' });

    min(path.potenciaMediaW, 0.01, { message: 'A potência média deve ser maior do que zero.' });
    max(path.potenciaMediaW, 9999.99, {
      message: 'A potência média deve ser no máximo 9.999,99 W.',
    });
  });

  private readonly defaultErrorMessage: string = this.isUpdateMode
    ? 'Erro inesperado ao atualizar as informações da potência.'
    : 'Erro inesperado ao criar a potência.';

  protected async salvar(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.errorMessage.set('');

    await submit(this.potenciaImpressoraForm, async (form) => {
      const { uuidMaterial, potenciaMediaW } = form().value();

      if (!isValidNumber(potenciaMediaW)) {
        this.errorMessage.set('Preencha os campos numéricos com valores válidos.');
        return;
      }

      this.isSaving.set(true);
      this.dialogRef.disableClose = true;

      const { uuidImpressora, potencia: potenciaEditada } = this.data;

      const request$ = potenciaEditada
        ? this.potenciaImpressoraService.updatePotenciaImpressora(
            uuidImpressora,
            potenciaEditada.material.uuid,
            { potenciaMediaW },
          )
        : this.potenciaImpressoraService.createPotenciaImpressora(uuidImpressora, {
            uuidMaterial,
            potenciaMediaW,
          });

      request$.subscribe({
        next: (potenciaImpressora) => {
          this.isSaving.set(false);
          this.dialogRef.close(potenciaImpressora);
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
