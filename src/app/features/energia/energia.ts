import { Component, OnInit, WritableSignal, signal } from '@angular/core';
import { EnergiaService } from './energia-service';
import { EnergiaResponseDto } from './energia-models';
import { extractHttpErrorMessage } from '../../core/utils/http-error-util';
import { Button } from '../../shared/components/button';
import { DatePipe, CurrencyPipe } from '@angular/common';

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

  constructor(private readonly energiaService: EnergiaService) {}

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

  protected openCreateEnergiaModal(): void {}

  protected openUpdateEnergiaModal(): void {}
}
