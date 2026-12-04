import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { IconButton } from '../../shared/components/icon-button';
import { provideIcons } from '@ng-icons/core';
import { matDeleteOutline, matEditOutline } from '@ng-icons/material-symbols/outline';
import { MaterialService } from './material-service';
import { MaterialResponseDto } from './material-models';
import { extractHttpErrorMessage } from '../../core/utils/http-error-util';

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
      error: (error) => {
        this.errorMessage.set(
          extractHttpErrorMessage(error, 'Erro inesperado ao carregar os materiais.'),
        );
      },
    });
  }
}
