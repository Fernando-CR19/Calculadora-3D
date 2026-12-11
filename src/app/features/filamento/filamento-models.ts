import { MaterialResponseDto } from '../material/material-models';

export interface FilamentoRequestDto {
  cor: string;
  precoKg: number;
  uuidMaterial: string;
}

export interface FilamentoResponseDto {
  uuid: string;
  cor: string;
  precoKg: number;
  material: MaterialResponseDto;
}
