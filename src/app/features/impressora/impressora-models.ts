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
