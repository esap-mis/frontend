import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../config/environment';
import { Page } from '../models/common.models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  get<T>(url: string, params?: Record<string, string | number | boolean>): Observable<T> {
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        httpParams = httpParams.set(key, String(value));
      });
    }
    return this.http.get<T>(`${environment.apiUrl}${url}`, { params: httpParams });
  }

  post<T>(url: string, body?: unknown): Observable<T> {
    return this.http.post<T>(`${environment.apiUrl}${url}`, body);
  }

  put<T>(url: string, body?: unknown): Observable<T> {
    return this.http.put<T>(`${environment.apiUrl}${url}`, body);
  }

  delete<T>(url: string): Observable<T> {
    return this.http.delete<T>(`${environment.apiUrl}${url}`);
  }
}
