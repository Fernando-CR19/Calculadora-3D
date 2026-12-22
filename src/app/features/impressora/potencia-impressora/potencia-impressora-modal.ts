import { Component, inject } from '@angular/core';
import { Modal } from '../../../shared/components/modal';
import { PotenciaImpressoraModalData } from './potencia-impressora-models';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';

@Component({
  imports: [Modal],
  selector: 'app-potencia-impressora-modal',
  templateUrl: './potencia-impressora-modal.html',
})
export class PotenciaImpressoraModal {
  protected readonly data = inject<PotenciaImpressoraModalData>(DIALOG_DATA);
  protected readonly modalTitle: string = `Potências: ${this.data.impressora.nome}`;

  constructor(private readonly dialogRef: DialogRef<unknown>) {}

  protected fechar(): void {
    this.dialogRef.close();
  }
}
