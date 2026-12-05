import { Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api-service';
import { Observable } from 'rxjs';
import { MaterialRequestDto, MaterialResponseDto } from './material-models';

@Injectable({
  providedIn: 'root',
})
export class MaterialService {
  constructor(private readonly api: ApiService) {}

  createMaterial(body: MaterialRequestDto): Observable<MaterialResponseDto> {
    return this.api.post<MaterialResponseDto, MaterialRequestDto>('/materiais', body);
  }

  listMaterials(): Observable<MaterialResponseDto[]> {
    return this.api.get<MaterialResponseDto[]>('/materiais');
  }

  deleteMaterial(uuid: string): Observable<void> {
    return this.api.delete(`/materiais/${uuid}`);
  }
}
