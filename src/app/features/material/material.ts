import { Component, OnInit, signal } from '@angular/core';
import { IconButton } from '../../shared/components/icon-button';
import { provideIcons } from '@ng-icons/core';
import { matDeleteOutline, matEditOutline } from '@ng-icons/material-symbols/outline';
import { HttpErrorResponse } from '@angular/common/http';
import { MaterialService } from './material-service';
import { MaterialResponseDto } from './material-models';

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

  constructor(private readonly materialService: MaterialService) {}

  ngOnInit(): void {
    this.loadMaterials();
  }

  protected loadMaterials(): void {
    this.materialService.listMaterials().subscribe({
      next: (materiais) => {
        this.materiais.set(materiais);
      },
      error: (error: HttpErrorResponse) => {
        console.error('Erro ao buscar materiais: ', error);
      },
    });
  }
}
