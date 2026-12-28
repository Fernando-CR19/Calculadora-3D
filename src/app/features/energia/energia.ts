import { Component, OnInit, WritableSignal, signal } from '@angular/core';
import { EnergiaService } from './energia-service';
import { EnergiaFormData, EnergiaResponseDto } from './energia-models';
import { extractHttpErrorMessage } from '../../core/utils/http-error-util';
import { Button } from '../../shared/components/button';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { Dialog } from '@angular/cdk/dialog';
import { EnergiaFormModal } from './energia-form-modal/energia-form-modal';

@Component({
  imports: [Button, DatePipe, CurrencyPipe],
  selector: 'app-energia',
  templateUrl: './energia.html',
  host: {
    class: 'flex flex-col flex-1',
  },
})
export class Energia implements OnInit {
  protected readonly errorMessage: WritableSignal<string> = signal('');
  protected readonly energia = signal<EnergiaResponseDto | null>(null);
  protected readonly isLoading = signal(true);

  constructor(
    private readonly energiaService: EnergiaService,
    private readonly dialog: Dialog,
  ) {}

  ngOnInit(): void {
    this.loadEnergia();
  }

  protected loadEnergia(): void {
    this.errorMessage.set('');
    this.isLoading.set(true);

    this.energiaService.getEnergia().subscribe({
      next: (energia) => {
        this.energia.set(energia);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(
          extractHttpErrorMessage(error, 'Erro inesperado ao carregar a energia.'),
        );
        this.isLoading.set(false);
      },
    });
  }

  protected openCreateEnergiaModal(): void {
    const dialogRef = this.dialog.open<EnergiaResponseDto>(EnergiaFormModal, {
      width: '400px',
      maxWidth: '90vw',
      ariaLabel: 'Cadastrar fatura de energia',
    });

    dialogRef.closed.subscribe((energiaCriada) => {
      if (!energiaCriada) return;
      this.energia.set(energiaCriada);
    });
  }

  protected openUpdateEnergiaModal(): void {
    const energia = this.energia();

    if (!energia) return;

    const dialogRef = this.dialog.open<EnergiaResponseDto, EnergiaFormData>(EnergiaFormModal, {
      width: '400px',
      maxWidth: '90vw',
      ariaLabel: 'Editar fatura de energia',
      data: {
        energia,
      },
    });

    dialogRef.closed.subscribe((energiaAtualizada) => {
      if (!energiaAtualizada) return;
      this.energia.set(energiaAtualizada);
    });
  }
}
