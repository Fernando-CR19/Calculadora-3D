import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { Button } from '../../shared/components/button';
import { ListContainer } from '../../shared/components/list-container';
import { ListItem } from '../../shared/components/list-item';
import { ImpressoraResponseDto } from './impressora-models';
import { ImpressoraService } from './impressora-service';
import { Dialog } from '@angular/cdk/dialog';
import { extractHttpErrorMessage } from '../../core/utils/http-error-util';
import { ConfirmModalData } from '../../shared/interfaces';
import { ConfirmModal } from '../../shared/components/confirm-modal';

@Component({
  imports: [Button, ListContainer, ListItem],
  selector: 'app-impressora',
  templateUrl: './impressora.html',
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
    console.log('Cadastrar impressora');
  }

  protected openUpdateImpressoraModal(impressora: ImpressoraResponseDto): void {
    console.log('Editar impressora');
  }

  protected openDeleteImpressoraModal(impressora: ImpressoraResponseDto): void {
    const dialogRef = this.dialog.open<boolean, ConfirmModalData>(ConfirmModal, {
      width: '400px',
      maxWidth: '90vw',
      ariaLabel: 'Excluir impressora',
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
