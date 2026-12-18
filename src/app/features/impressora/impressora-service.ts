import { Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api-service';
import { Observable } from 'rxjs';
import { ImpressoraRequestDto, ImpressoraResponseDto } from './impressora-models';

@Injectable({
  providedIn: 'root',
})
export class ImpressoraService {
  constructor(private readonly api: ApiService) {}

  createImpressora(body: ImpressoraRequestDto): Observable<ImpressoraResponseDto> {
    return this.api.post<ImpressoraResponseDto, ImpressoraRequestDto>('/impressoras', body);
  }

  listImpressoras(): Observable<ImpressoraResponseDto[]> {
    return this.api.get<ImpressoraResponseDto[]>('/impressoras');
  }

  updateImpressora(uuid: string, body: ImpressoraRequestDto): Observable<ImpressoraResponseDto> {
    return this.api.put<ImpressoraResponseDto, ImpressoraRequestDto>(`/impressoras/${uuid}`, body);
  }

  deleteImpressora(uuid: string): Observable<void> {
    return this.api.delete(`/impressoras/${uuid}`);
  }
}
