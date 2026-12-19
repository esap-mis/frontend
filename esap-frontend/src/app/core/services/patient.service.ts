import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { Patient, PatientDTO } from '../models/patient.models';
import { Page } from '../models/common.models';

const PATIENT_URL = '/api/patient';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private api = inject(ApiService);

  getList(page?: number): Observable<Page<Patient>> {
    return this.api.get<Page<Patient>>(`${PATIENT_URL}`, { page: page ?? 0 });
  }

  getLatest(): Observable<Patient[]> {
    return this.api.get<Patient[]>(`${PATIENT_URL}/latest`);
  }

  getCount(): Observable<number> {
    return this.api.get<number>(`${PATIENT_URL}/count`);
  }

  getStatisticsByGender(): Observable<{ male: number; female: number }> {
    return this.api.get<{ male: number; female: number }>(`${PATIENT_URL}/statistics/by-gender`);
  }

  getStatisticsByAge(): Observable<{ child: number; adult: number; elderly: number }> {
    return this.api.get<{ child: number; adult: number; elderly: number }>(`${PATIENT_URL}/statistics/by-age`);
  }

  search(firstName: string, lastName: string, patronymic: string): Observable<Page<Patient>> {
    return this.api.get<Page<Patient>>(`${PATIENT_URL}`, { firstName, patronymic, lastName });
  }

  getById(id: number): Observable<Patient> {
    return this.api.get<Patient>(`${PATIENT_URL}/${id}`);
  }

  create(dto: PatientDTO): Observable<PatientDTO> {
    return this.api.post<PatientDTO>(PATIENT_URL, dto);
  }

  update(id: number, dto: PatientDTO): Observable<PatientDTO> {
    return this.api.post<PatientDTO>(`${PATIENT_URL}/${id}/update`, dto);
  }
}
