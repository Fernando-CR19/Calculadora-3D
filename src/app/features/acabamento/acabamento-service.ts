import { Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api-service';
import { AcabamentoRequestDto, AcabamentoResponseDto } from './acabamento-models';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AcabamentoService {
  constructor(private readonly api: ApiService) {}

  upsertAcabamento(body: AcabamentoRequestDto): Observable<AcabamentoResponseDto> {
    return this.api.put<AcabamentoResponseDto, AcabamentoRequestDto>('/acabamento', body);
  }

  getAcabamento(): Observable<AcabamentoResponseDto | null> {
    return this.api.get<AcabamentoResponseDto | null>('/acabamento');
  }
}
