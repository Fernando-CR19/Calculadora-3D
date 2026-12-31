import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { AcabamentoService } from './acabamento-service';
import { Dialog } from '@angular/cdk/dialog';
import { AcabamentoFormData, AcabamentoResponseDto } from './acabamento-models';
import { extractHttpErrorMessage } from '../../core/utils/http-error-util';
import { Button } from '../../shared/components/button';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { AcabamentoFormModal } from './acabamento-form-modal/acabamento-form-modal';

@Component({
  imports: [Button, DatePipe, CurrencyPipe],
  selector: 'app-acabamento',
  templateUrl: './acabamento.html',
  host: {
    class: 'flex flex-col flex-1',
  },
})
export class Acabamento implements OnInit {
  protected readonly errorMessage: WritableSignal<string> = signal('');
  protected readonly acabamento = signal<AcabamentoResponseDto | null>(null);
  protected readonly isLoading = signal(true);

  constructor(
    private readonly acabamentoService: AcabamentoService,
    private readonly dialog: Dialog,
  ) {}

  ngOnInit(): void {
    this.loadAcabamento();
  }

  protected loadAcabamento(): void {
    this.errorMessage.set('');
    this.isLoading.set(true);

    this.acabamentoService.getAcabamento().subscribe({
      next: (acabamento) => {
        this.acabamento.set(acabamento);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(
          extractHttpErrorMessage(error, 'Erro inesperado ao carregar o valor do acabamento.'),
        );
        this.isLoading.set(false);
      },
    });
  }

  protected openCreateAcabamentoModal(): void {
    const dialogRef = this.dialog.open<AcabamentoResponseDto>(AcabamentoFormModal, {
      width: '400px',
      maxWidth: '90vw',
      ariaLabel: 'Cadastrar valor da hora trabalhada',
    });

    dialogRef.closed.subscribe((acabamentoCriado) => {
      if (!acabamentoCriado) return;
      this.acabamento.set(acabamentoCriado);
    });
  }

  protected openUpdateAcabamentoModal(): void {
    const acabamento = this.acabamento();

    if (!acabamento) return;

    const dialogRef = this.dialog.open<AcabamentoResponseDto, AcabamentoFormData>(
      AcabamentoFormModal,
      {
        width: '400px',
        maxWidth: '90vw',
        ariaLabel: 'Editar valor da hora trabalhada',
        data: {
          acabamento,
        },
      },
    );

    dialogRef.closed.subscribe((acabamentoAtualizado) => {
      if (!acabamentoAtualizado) return;
      this.acabamento.set(acabamentoAtualizado);
    });
  }
}
