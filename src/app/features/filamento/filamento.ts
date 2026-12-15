import { Component, computed, OnInit, signal, WritableSignal } from '@angular/core';
import { FilamentoService } from './filamento-service';
import { FilamentoComDescricao, FilamentoFormData, FilamentoResponseDto } from './filamento-models';
import { IconButton } from '../../shared/components/icon-button';
import { Button } from '../../shared/components/button';
import { matDeleteOutline, matEditOutline } from '@ng-icons/material-symbols/outline';
import { provideIcons } from '@ng-icons/core';
import { extractHttpErrorMessage } from '../../core/utils/http-error-util';
import { Dialog } from '@angular/cdk/dialog';
import { ConfirmModalData } from '../../shared/interfaces';
import { ConfirmModal } from '../../shared/components/confirm-modal';
import { FilamentoFormModal } from './filamento-form-modal/filamento-form-modal';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [IconButton, Button, CurrencyPipe],
  selector: 'app-filamento',
  templateUrl: './filamento.html',
  providers: [provideIcons({ matEditOutline, matDeleteOutline })],
  host: {
    class: 'flex flex-col flex-1',
  },
})
export class Filamento implements OnInit {
  protected readonly filamentos = signal<FilamentoResponseDto[]>([]);
  protected readonly errorMessage: WritableSignal<string> = signal('');
  protected readonly filamentosFormatados = computed<FilamentoComDescricao[]>(() =>
    this.filamentos().map((filamento) => ({
      ...filamento,
      descricao: `${filamento.cor} - ${filamento.material.nome}`,
    })),
  );

  constructor(
    private readonly filamentoService: FilamentoService,
    private readonly dialog: Dialog,
  ) {}

  ngOnInit(): void {
    this.loadFilamentos();
  }

  protected loadFilamentos(): void {
    this.errorMessage.set('');
    this.filamentoService.listFilamentos().subscribe({
      next: (filamentos) => {
        this.filamentos.set(filamentos);
      },
      error: (error) => {
        this.errorMessage.set(
          extractHttpErrorMessage(error, 'Erro inesperado ao carregar os filamentos.'),
        );
      },
    });
  }

  protected openCreateFilamentoModal(): void {
    const dialogRef = this.dialog.open<FilamentoResponseDto>(FilamentoFormModal, {
      width: '400px',
      maxWidth: '90vw',
      ariaLabel: 'Novo filamento',
    });

    dialogRef.closed.subscribe((filamentoCriado) => {
      if (!filamentoCriado) return;
      this.loadFilamentos();
    });
  }

  protected openUpdateFilamentoModal(filamento: FilamentoComDescricao): void {
    const dialogRef = this.dialog.open<FilamentoResponseDto, FilamentoFormData>(
      FilamentoFormModal,
      {
        width: '400px',
        maxWidth: '90vw',
        ariaLabel: `Editar ${filamento.descricao}`,
        data: {
          filamento,
        },
      },
    );

    dialogRef.closed.subscribe((filamentoAtualizado) => {
      if (!filamentoAtualizado) return;
      this.loadFilamentos();
    });
  }

  protected openDeleteFilamentoModal(filamento: FilamentoComDescricao): void {
    const dialogRef = this.dialog.open<boolean, ConfirmModalData>(ConfirmModal, {
      width: '400px',
      maxWidth: '90vw',
      ariaLabel: 'Excluir filamento',
      data: {
        titulo: `Excluir: ${filamento.descricao}`,
        mensagem: `Tem certeza que deseja excluir o filamento ${filamento.descricao}?`,
        acaoConfirmar: () => this.filamentoService.deleteFilamento(filamento.uuid),
      },
    });

    dialogRef.closed.subscribe((confirmado) => {
      if (!confirmado) return;
      this.loadFilamentos();
    });
  }
}
