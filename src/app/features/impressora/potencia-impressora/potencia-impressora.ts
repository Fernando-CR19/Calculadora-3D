import { Component, input, OnInit, signal, WritableSignal } from '@angular/core';
import {
  PotenciaImpressoraFormData,
  PotenciaImpressoraResponseDto,
} from './potencia-impressora-models';
import { PotenciaImpressoraService } from './potencia-impressora-service';
import { extractHttpErrorMessage } from '../../../core/utils/http-error-util';
import { Button } from '../../../shared/components/button';
import { ListContainer } from '../../../shared/components/list-container';
import { ListItem } from '../../../shared/components/list-item';
import { Router, RouterLink } from '@angular/router';
import { Location } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { matArrowBackOutline } from '@ng-icons/material-symbols/outline';
import { Dialog } from '@angular/cdk/dialog';
import { ConfirmModalData } from '../../../shared/interfaces';
import { ConfirmModal } from '../../../shared/components/confirm-modal';
import { PotenciaImpressoraFormModal } from './potencia-impressora-form-modal/potencia-impressora-form-modal';

@Component({
  imports: [Button, ListContainer, ListItem, RouterLink, NgIcon],
  selector: 'app-potencia-impressora',
  templateUrl: './potencia-impressora.html',
  providers: [provideIcons({ matArrowBackOutline })],
  host: {
    class: 'flex flex-col flex-1',
  },
})
export class PotenciaImpressora implements OnInit {
  readonly uuidImpressora = input.required<string>();
  protected readonly pageTitle: string;
  protected readonly errorMessage: WritableSignal<string> = signal('');
  protected readonly potencias = signal<PotenciaImpressoraResponseDto[]>([]);

  constructor(
    private readonly potenciaImpressoraService: PotenciaImpressoraService,
    private readonly router: Router,
    private readonly location: Location,
    private readonly dialog: Dialog,
  ) {
    const nomeImpressora =
      this.extractNomeImpressora(this.router.currentNavigation()?.extras.state) ||
      this.extractNomeImpressora(this.location.getState());

    this.pageTitle = nomeImpressora ? `Potências: ${nomeImpressora}` : 'Potências';
  }

  ngOnInit(): void {
    this.loadPotencias();
  }

  protected loadPotencias(): void {
    this.errorMessage.set('');
    const uuidImpressora = this.uuidImpressora();

    this.potenciaImpressoraService.listPotenciasImpressora(uuidImpressora).subscribe({
      next: (potencias) => {
        this.potencias.set(potencias);
      },
      error: (error) => {
        this.errorMessage.set(
          extractHttpErrorMessage(error, 'Erro inesperado ao carregar as potências.'),
        );
      },
    });
  }

  protected openCreatePotenciaImpressoraModal(): void {
    const uuidImpressora = this.uuidImpressora();

    const dialogRef = this.dialog.open<PotenciaImpressoraResponseDto, PotenciaImpressoraFormData>(
      PotenciaImpressoraFormModal,
      {
        width: '400px',
        maxWidth: '90vw',
        ariaLabel: 'Nova potência',
        data: {
          uuidImpressora,
        },
      },
    );

    dialogRef.closed.subscribe((potenciaCriada) => {
      if (!potenciaCriada) return;
      this.loadPotencias();
    });
  }

  protected openUpdatePotenciaImpressoraModal(potencia: PotenciaImpressoraResponseDto): void {
    const uuidImpressora = this.uuidImpressora();

    const dialogRef = this.dialog.open<PotenciaImpressoraResponseDto, PotenciaImpressoraFormData>(
      PotenciaImpressoraFormModal,
      {
        width: '400px',
        maxWidth: '90vw',
        ariaLabel: 'Editar potência',
        data: {
          uuidImpressora,
          potencia
        },
      },
    );

    dialogRef.closed.subscribe((potenciaAtualizada) => {
      if (!potenciaAtualizada) return;
      this.loadPotencias();
    });
  }

  protected openDeletePotenciaImpressoraModal(potencia: PotenciaImpressoraResponseDto): void {
    const uuidImpressora = this.uuidImpressora();

    const dialogRef = this.dialog.open<boolean, ConfirmModalData>(ConfirmModal, {
      width: '400px',
      maxWidth: '90vw',
      ariaLabel: `Excluir a potência do material: ${potencia.material.nome}`,
      data: {
        titulo: `Excluir potência: ${potencia.material.nome}`,
        mensagem: `Tem certeza que deseja excluir a potência do material: ${potencia.material.nome}?`,
        acaoConfirmar: () =>
          this.potenciaImpressoraService.deletePotenciaImpressora(
            uuidImpressora,
            potencia.material.uuid,
          ),
      },
    });

    dialogRef.closed.subscribe((confirmado) => {
      if (!confirmado) return;
      this.loadPotencias();
    });
  }

  private extractNomeImpressora(state: unknown): string {
    if (
      typeof state === 'object' &&
      state !== null &&
      'nomeImpressora' in state &&
      typeof state.nomeImpressora === 'string'
    ) {
      return state.nomeImpressora.trim();
    }
    return '';
  }
}
