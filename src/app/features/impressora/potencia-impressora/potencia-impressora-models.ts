import { MaterialResponseDto } from '../../material/material-models';
import { ImpressoraResponseDto } from '../impressora-models';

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

export interface PotenciaImpressoraModalData {
  impressora: ImpressoraResponseDto;
}
