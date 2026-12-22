import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { Button } from '../../shared/components/button';
import { ListContainer } from '../../shared/components/list-container';
import { ListItem } from '../../shared/components/list-item';
import { ImpressoraFormData, ImpressoraResponseDto } from './impressora-models';
import { ImpressoraService } from './impressora-service';
import { Dialog } from '@angular/cdk/dialog';
import { extractHttpErrorMessage } from '../../core/utils/http-error-util';
import { ConfirmModalData } from '../../shared/interfaces';
import { ConfirmModal } from '../../shared/components/confirm-modal';
import { ImpressoraFormModal } from './impressora-form-modal/impressora-form-modal';
import { IconButton } from '../../shared/components/icon-button';
import { provideIcons } from '@ng-icons/core';
import { matBoltOutline } from '@ng-icons/material-symbols/outline';
import { PotenciaImpressoraModal } from './potencia-impressora/potencia-impressora-modal';
import { PotenciaImpressoraModalData } from './potencia-impressora/potencia-impressora-models';

@Component({
  imports: [Button, ListContainer, ListItem, IconButton],
  selector: 'app-impressora',
  templateUrl: './impressora.html',
  providers: [provideIcons({ matBoltOutline })],
  host: {
    class: 'flex flex-col flex-1',
  },
})
export class Impressora implements OnInit {
  protected readonly impressoras = signal<ImpressoraResponseDto[]>([]);
  protected readonly errorMessage: WritableSignal<string> = signal('');

  constructor(
    private readonly impressoraService: ImpressoraService,
    private readonly dialog: Dialog,
  ) {}

  ngOnInit(): void {
    this.loadImpressoras();
  }

  protected loadImpressoras(): void {
    this.errorMessage.set('');
    this.impressoraService.listImpressoras().subscribe({
      next: (impressoras) => {
        this.impressoras.set(impressoras);
      },
      error: (error) => {
        this.errorMessage.set(
          extractHttpErrorMessage(error, 'Erro inesperado ao carregar as impressoras'),
        );
      },
    });
  }

  protected openCreateImpressoraModal(): void {
    const dialogRef = this.dialog.open<ImpressoraResponseDto>(ImpressoraFormModal, {
      width: '400px',
      maxWidth: '90vw',
      ariaLabel: 'Nova impressora',
    });

    dialogRef.closed.subscribe((impressoraCriada) => {
      if (!impressoraCriada) return;
      this.loadImpressoras();
    });
  }

  protected openPotenciaImpressoraModal(impressora: ImpressoraResponseDto): void {
    this.dialog.open<unknown, PotenciaImpressoraModalData>(PotenciaImpressoraModal, {
      width: '400px',
      maxWidth: '90vw',
      ariaLabel: `Potências: ${impressora.nome}`,
      data: {
        impressora,
      },
    });
  }

  protected openUpdateImpressoraModal(impressora: ImpressoraResponseDto): void {
    const dialogRef = this.dialog.open<ImpressoraResponseDto, ImpressoraFormData>(
      ImpressoraFormModal,
      {
        width: '400px',
        maxWidth: '90vw',
        ariaLabel: `Editar ${impressora.nome}`,
        data: {
          impressora,
        },
      },
    );

    dialogRef.closed.subscribe((impressoraAtualizada) => {
      if (!impressoraAtualizada) return;
      this.loadImpressoras();
    });
  }

  protected openDeleteImpressoraModal(impressora: ImpressoraResponseDto): void {
    const dialogRef = this.dialog.open<boolean, ConfirmModalData>(ConfirmModal, {
      width: '400px',
      maxWidth: '90vw',
      ariaLabel: `Excluir ${impressora.nome}`,
      data: {
        titulo: `Excluir: ${impressora.nome}`,
        mensagem: `Tem certeza que deseja excluir a impressora: ${impressora.nome}?`,
        acaoConfirmar: () => this.impressoraService.deleteImpressora(impressora.uuid),
      },
    });

    dialogRef.closed.subscribe((confirmado) => {
      if (!confirmado) return;
      this.loadImpressoras();
    });
  }
}
