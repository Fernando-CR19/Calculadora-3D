import { MaterialResponseDto } from '../../material/material-models';

export interface CreatePotenciaImpressoraRequestDto {
  uuidMaterial: string;
  potenciaMediaW: number;
}

export interface PotenciaImpressoraResponseDto {
  material: MaterialResponseDto;
  potenciaMediaW: number;
}

export interface UpdatePotenciaImpressoraDto {
  potenciaMediaW: number;
}
