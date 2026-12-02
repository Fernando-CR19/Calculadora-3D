import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiParams } from '../../shared/types';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private static readonly API_URL = environment.apiUrl;

  constructor(private readonly http: HttpClient) {}

  get<T>(path: string, params?: ApiParams): Observable<T> {
    return this.http.get<T>(`${ApiService.API_URL}${path}`, { params });
  }

  post<T, TBody>(path: string, body: TBody): Observable<T> {
    return this.http.post<T>(`${ApiService.API_URL}${path}`, body);
  }

  put<T, TBody>(path: string, body: TBody): Observable<T> {
    return this.http.put<T>(`${ApiService.API_URL}${path}`, body);
  }

  delete(path: string): Observable<void> {
    return this.http.delete<void>(`${ApiService.API_URL}${path}`);
  }
}
