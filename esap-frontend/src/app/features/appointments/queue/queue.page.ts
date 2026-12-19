import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ScheduleService } from '../../../core/services/schedule.service';
import { Schedule } from '../../../core/models/schedule.models';
import { Appointment } from '../../../core/models/appointment.models';
import { ButtonComponent } from '../../../shared/components/button/button.component';

@Component({
  selector: 'app-queue-page',
  standalone: true,
  imports: [ButtonComponent, RouterLink, DatePipe],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Журнал приемов</h1>
      </div>
      <div class="queue-date">
        <span>На {{ currentDate | date:'dd MMMM yyyy' }}</span>
      </div>
      <div class="timeline">
        @for (group of grouped(); track group.time) {
          <div class="time-group">
            <span class="time-label">{{ group.time }}</span>
            @for (appt of group.appointments; track appt.id) {
              <div class="appointment-card">
                <div class="appt-patient">{{ appt.patient.lastName }} {{ appt.patient.firstName }} {{ appt.patient.patronymic }}</div>
                <a [routerLink]="['/patients', appt.patient.id, 'medical-card']" class="appt-card-link">Мед. карта</a>
              </div>
            }
          </div>
        }
        @if (grouped().length === 0) {
          <div class="empty">На сегодня приемов нет.</div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .page { padding: 1.5rem; max-width: 700px; margin: 0 auto; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0 0 0.5rem 0; }
      .queue-date { font-size: 0.875rem; color: #6b7280; margin-bottom: 1rem; }
      .timeline { display: flex; flex-direction: column; gap: 0.5rem; }
      .time-group { border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; }
      .time-label { background: #f9fafb; padding: 0.5rem 0.75rem; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb; }
      .appointment-card { padding: 0.75rem; border-bottom: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; }
      .appointment-card:last-child { border-bottom: none; }
      .appt-patient { font-weight: 500; color: #111827; }
      .appt-card-link { font-size: 0.8rem; color: #2563eb; text-decoration: none; }
      .appt-card-link:hover { text-decoration: underline; }
      .empty { color: #6b7280; padding: 2rem; text-align: center; }
    `,
  ],
})
export class QueuePage {
  private scheduleService = inject(ScheduleService);

  readonly currentDate = new Date();
  readonly appointments = signal<Appointment[]>([]);

  constructor() {
    this.scheduleService.getByDay().subscribe({
      next: (schedules: Schedule[]) => {
        const appts = schedules.flatMap((s) => s.appointments ?? []);
        this.appointments.set(appts);
      },
      error: () => this.appointments.set([]),
    });
  }

  readonly grouped = (): { time: string; appointments: Appointment[] }[] => {
    const sorted = [...this.appointments()].sort((a, b) => a.startAppointments.localeCompare(b.startAppointments));
    const groups: Map<string, Appointment[]> = new Map();
    for (const a of sorted) {
      const time = a.startAppointments.substring(0, 5);
      const arr = groups.get(time) ?? [];
      arr.push(a);
      groups.set(time, arr);
    }
    return Array.from(groups.entries()).map(([time, appointments]) => ({ time, appointments }));
  };
}
