import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { FilamentoService } from './filamento-service';
import { FilamentoResponseDto } from './filamento-models';
import { IconButton } from '../../shared/components/icon-button';
import { Button } from '../../shared/components/button';
import { matDeleteOutline, matEditOutline } from '@ng-icons/material-symbols/outline';
import { provideIcons } from '@ng-icons/core';
import { extractHttpErrorMessage } from '../../core/utils/http-error-util';

@Component({
  imports: [IconButton, Button],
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

  constructor(private readonly filamentoService: FilamentoService) {}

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
    console.log('Cadastrar filamento');
  }

  protected openUpdateFilamentoModal(filamento: FilamentoResponseDto): void {
    console.log('Atualizar filamento');
  }

  protected openDeleteFilamentoModal(filamento: FilamentoResponseDto): void {
    console.log('Excluir filamento');
  }
}
