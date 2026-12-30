export interface AcabamentoRequestDto {
  valorHora: number;
}

export interface AcabamentoResponseDto {
  updatedAt: string;
  valorHora: number;
  valorPorMinuto: number;
}

export interface AcabamentoFormData {
  acabamento?: AcabamentoResponseDto;
}

export interface AcabamentoFormModel {
  valorHora: number | null;
}
