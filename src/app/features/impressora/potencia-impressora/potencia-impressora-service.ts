import { Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api-service';
import { Observable } from 'rxjs';
import {
  CreatePotenciaImpressoraRequestDto,
  PotenciaImpressoraResponseDto,
  UpdatePotenciaImpressoraDto,
} from './potencia-impressora-models';

@Injectable({
  providedIn: 'root',
})
export class PotenciaImpressoraService {
  constructor(private readonly api: ApiService) {}

  createPotenciaImpressora(
    uuidImpressora: string,
    body: CreatePotenciaImpressoraRequestDto,
  ): Observable<PotenciaImpressoraResponseDto> {
    return this.api.post<PotenciaImpressoraResponseDto, CreatePotenciaImpressoraRequestDto>(
      this.buildBasePath(uuidImpressora),
      body,
    );
  }

  listPotenciasImpressora(uuidImpressora: string): Observable<PotenciaImpressoraResponseDto[]> {
    return this.api.get<PotenciaImpressoraResponseDto[]>(this.buildBasePath(uuidImpressora));
  }

  updatePotenciaImpressora(
    uuidImpressora: string,
    uuidMaterial: string,
    body: UpdatePotenciaImpressoraDto,
  ): Observable<PotenciaImpressoraResponseDto> {
    return this.api.put<PotenciaImpressoraResponseDto, UpdatePotenciaImpressoraDto>(
      `${this.buildBasePath(uuidImpressora)}/${uuidMaterial}`,
      body,
    );
  }

  deletePotenciaImpressora(uuidImpressora: string, uuidMaterial: string): Observable<void> {
    return this.api.delete(`${this.buildBasePath(uuidImpressora)}/${uuidMaterial}`);
  }

  private buildBasePath(uuidImpressora: string): string {
    return `/impressoras/${uuidImpressora}/materiais`;
  }
}
