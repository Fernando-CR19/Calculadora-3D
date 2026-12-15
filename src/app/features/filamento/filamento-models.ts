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

export interface FilamentoComDescricao extends FilamentoResponseDto {
  descricao: string;
}

export interface FilamentoFormData {
  filamento?: FilamentoComDescricao;
}

export interface FilamentoFormModel {
  cor: string;
  precoKg: number | null;
  uuidMaterial: string;
}
