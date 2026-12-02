import { Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api-service';
import { Observable } from 'rxjs';
import { MaterialResponseDto } from './material-models';

@Injectable({
  providedIn: 'root',
})
export class MaterialService {
  constructor(private readonly api: ApiService) {}

  listMaterials(): Observable<MaterialResponseDto[]> {
    return this.api.get<MaterialResponseDto[]>('/materiais');
  }
}
