import { Component, signal } from '@angular/core';
import { MaterialResponseDto } from '../../shared/interfaces';
import { IconButton } from '../../shared/components/icon-button';
import { provideIcons } from '@ng-icons/core';
import { matDeleteOutline, matEditOutline } from '@ng-icons/material-symbols/outline';

@Component({
  imports: [IconButton],
  selector: 'app-material',
  templateUrl: './material.html',
  providers: [provideIcons({ matEditOutline, matDeleteOutline })],
  host: {
    class: 'flex flex-col flex-1',
  },
})
export class Material {
  protected readonly materiais = signal<MaterialResponseDto[]>([
    { uuid: '11a6783e-853f-4bc4-b621-6c7bfd29b61f', nome: 'PLA' },
    { uuid: '11a6783e-853f-4bc4-b621-6c7bfd29b61fa', nome: 'PETG' },
  ]);
}
