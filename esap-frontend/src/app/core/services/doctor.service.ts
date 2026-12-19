import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { Doctor, DoctorDTO, DoctorRegistrationDTO } from '../models/doctor.models';
import { Page } from '../models/common.models';

const DOCTOR_URL = '/api/doctor';

@Injectable({ providedIn: 'root' })
export class DoctorService {
  private api = inject(ApiService);

  getList(page: number = 0): Observable<Page<Doctor>> {
    return this.api.get<Page<Doctor>>(`${DOCTOR_URL}`, { page });
  }

  getCount(): Observable<number> {
    return this.api.get<number>(`${DOCTOR_URL}/count`);
  }

  getHomeDoctor(): Observable<Doctor> {
    return this.api.get<Doctor>(`${DOCTOR_URL}/home`);
  }

  getById(id: number): Observable<Doctor> {
    return this.api.get<Doctor>(`${DOCTOR_URL}/${id}`);
  }

  create(dto: DoctorRegistrationDTO): Observable<DoctorDTO> {
    return this.api.post<DoctorDTO>(DOCTOR_URL, dto);
  }

  update(id: number, dto: DoctorDTO): Observable<DoctorDTO> {
    return this.api.post<DoctorDTO>(`${DOCTOR_URL}/${id}/update`, dto);
  }
}
