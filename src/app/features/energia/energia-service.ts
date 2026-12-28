import { Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api-service';
import { EnergiaRequestDto, EnergiaResponseDto } from './energia-models';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EnergiaService {
  constructor(private readonly api: ApiService) {}

  upsertEnergia(body: EnergiaRequestDto): Observable<EnergiaResponseDto> {
    return this.api.put<EnergiaResponseDto, EnergiaRequestDto>('/energia', body);
  }

  getEnergia(): Observable<EnergiaResponseDto | null> {
    return this.api.get<EnergiaResponseDto | null>('/energia');
  }
}
