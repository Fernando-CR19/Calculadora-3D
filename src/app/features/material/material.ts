import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { IconButton } from '../../shared/components/icon-button';
import { provideIcons } from '@ng-icons/core';
import { matDeleteOutline, matEditOutline } from '@ng-icons/material-symbols/outline';
import { MaterialService } from './material-service';
import { MaterialResponseDto } from './material-models';
import { extractHttpErrorMessage } from '../../core/utils/http-error-util';
import { Dialog } from '@angular/cdk/dialog';
import { MaterialFormModal } from './material-form-modal/material-form-modal';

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

  constructor(
    private readonly materialService: MaterialService,
    private readonly dialog: Dialog,
  ) {}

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

  protected openCreateMaterialModal(): void {
    const dialogRef = this.dialog.open<MaterialResponseDto>(MaterialFormModal, {
      width: '400px',
      maxWidth: '90vw',
      ariaLabel: 'Novo material',
    });

    dialogRef.closed.subscribe((materialCriado) => {
      if (!materialCriado) return;
      this.loadMaterials();
    });
  }
}
