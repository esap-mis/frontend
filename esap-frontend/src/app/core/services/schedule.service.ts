import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { Schedule, ScheduleDTO } from '../models/schedule.models';
import { Appointment, AppointmentDTO } from '../models/appointment.models';
import { AppointmentsCountByDayDTO } from '../models/common.models';

const SCHEDULE_URL = '/api/schedule';

@Injectable({ providedIn: 'root' })
export class ScheduleService {
  private api = inject(ApiService);

  getByDay(date?: string): Observable<Schedule[]> {
    return this.api.get<Schedule[]>(`${SCHEDULE_URL}/day`, date ? { date } : undefined);
  }

  getById(id: number): Observable<Schedule> {
    return this.api.get<Schedule>(`${SCHEDULE_URL}/${id}`);
  }

  create(dto: ScheduleDTO): Observable<AppointmentDTO> {
    return this.api.post<AppointmentDTO>(SCHEDULE_URL, dto);
  }

  addAppointment(scheduleId: number, dto: AppointmentDTO): Observable<AppointmentDTO> {
    return this.api.post<AppointmentDTO>(`${SCHEDULE_URL}/${scheduleId}/appointment`, dto);
  }

  getLatestAppointments(): Observable<Appointment[]> {
    return this.api.get<Appointment[]>(`${SCHEDULE_URL}/appointment/latest`);
  }

  getCountByDay(): Observable<AppointmentsCountByDayDTO[]> {
    return this.api.get<AppointmentsCountByDayDTO[]>(`${SCHEDULE_URL}/appointment/count-by-day`);
  }
}
