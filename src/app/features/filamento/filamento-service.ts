import { Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api-service';
import { Observable } from 'rxjs';
import { FilamentoRequestDto, FilamentoResponseDto } from './filamento-models';

@Injectable({
  providedIn: 'root',
})
export class FilamentoService {
  constructor(private readonly api: ApiService) {}

  createFilamento(body: FilamentoRequestDto): Observable<FilamentoResponseDto> {
    return this.api.post<FilamentoResponseDto, FilamentoRequestDto>('/filamentos', body);
  }

  listFilamentos(): Observable<FilamentoResponseDto[]> {
    return this.api.get<FilamentoResponseDto[]>('/filamentos');
  }

  updateFilamento(uuid: string, body: FilamentoRequestDto): Observable<FilamentoResponseDto> {
    return this.api.put<FilamentoResponseDto, FilamentoRequestDto>(`/filamentos/${uuid}`, body);
  }

  deleteFilamento(uuid: string): Observable<void> {
    return this.api.delete(`/filamentos/${uuid}`);
  }
}
