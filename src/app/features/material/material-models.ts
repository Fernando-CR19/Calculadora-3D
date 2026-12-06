export interface MaterialRequestDto {
  nome: string;
}

export interface MaterialResponseDto {
  uuid: string;
  nome: string;
}

export interface MaterialFormData {
  material?: MaterialResponseDto;
}
