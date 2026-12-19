export interface ImpressoraRequestDto {
  nome: string;
  custoAquisicao: number;
  vidaUtilHoras: number;
  potenciaMediaAmsW: number;
}

export interface ImpressoraResponseDto {
  uuid: string;
  nome: string;
  custoAquisicao: number;
  vidaUtilHoras: number;
  potenciaMediaAmsW: number;
  depreciacaoPorHora: number;
}

export interface ImpressoraFormData {
  impressora?: ImpressoraResponseDto;
}

export interface ImpressoraFormModel {
  nome: string;
  custoAquisicao: number | null;
  vidaUtilHoras: number | null;
  potenciaMediaAmsW: number | null;
}
