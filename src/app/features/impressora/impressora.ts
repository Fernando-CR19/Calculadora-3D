import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { Button } from '../../shared/components/button';
import { ListContainer } from '../../shared/components/list-container';
import { ListItem } from '../../shared/components/list-item';
import { ImpressoraResponseDto } from './impressora-models';
import { ImpressoraService } from './impressora-service';
import { Dialog } from '@angular/cdk/dialog';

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
    console.log('Listar impressoras');
  }

  protected openCreateImpressoraModal(): void {
    console.log('Cadastrar impressora');
  }

  protected openUpdateImpressoraModal(impressora: ImpressoraResponseDto): void {
    console.log('Editar impressora');
  }

  protected openDeleteImpressoraModal(impressora: ImpressoraResponseDto): void {
    console.log('Excluir impressora');
  }
}
