export interface EnergiaRequestDto {
  valorFatura: number;
  consumoKwh: number;
}

export interface EnergiaResponseDto {
  updatedAt: string;
  valorFatura: number;
  consumoKwh: number;
  precoKwh: number;
}

export interface EnergiaFormData {
  energia?: EnergiaResponseDto;
}

export interface EnergiaFormModel {
  valorFatura: number | null;
  consumoKwh: number | null;
}
