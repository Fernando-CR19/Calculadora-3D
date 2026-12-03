import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { IconButton } from '../../shared/components/icon-button';
import { provideIcons } from '@ng-icons/core';
import { matDeleteOutline, matEditOutline } from '@ng-icons/material-symbols/outline';
import { HttpErrorResponse } from '@angular/common/http';
import { MaterialService } from './material-service';
import { MaterialResponseDto } from './material-models';
import { ErrorDefaultResponse } from '../../shared/interfaces';

@Component({
  imports: [IconButton],
  selector: 'app-material',
  templateUrl: './material.html',
  providers: [provideIcons({ matEditOutline, matDeleteOutline })],
  host: {
    class: 'flex flex-col flex-1',
  },
})
export class Material implements OnInit {
  protected readonly materiais = signal<MaterialResponseDto[]>([]);
  protected readonly errorMessage: WritableSignal<string> = signal('');

  constructor(private readonly materialService: MaterialService) {}

  ngOnInit(): void {
    this.loadMaterials();
  }

  protected loadMaterials(): void {
    this.errorMessage.set('');
    this.materialService.listMaterials().subscribe({
      next: (materiais) => {
        this.materiais.set(materiais);
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 0 || error.error instanceof Error) {
          this.errorMessage.set(
            'Não foi possível estabelecer uma conexão com o servidor. Tente novamente mais tarde.',
          );
          return;
        }
        const apiError: ErrorDefaultResponse = error.error;
        const message = apiError?.message || 'Erro inesperado ao carregar os materiais.';
        this.errorMessage.set(message);
      },
    });
  }
}
