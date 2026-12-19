import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ScheduleService } from '../../core/services/schedule.service';
import { Schedule } from '../../core/models/schedule.models';
import { ModalService } from '../../shared/services/modal.service';
import { NewScheduleComponent, NewScheduleData } from './new-schedule.component';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'app-schedule-page',
  standalone: true,
  imports: [ButtonComponent, DatePipe],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Расписание</h1>
        <app-button variant="primary" (clicked)="openAddSchedule()">Добавить расписание</app-button>
      </div>
      <div class="schedules-list">
        @for (s of schedules(); track s.id) {
          <div class="schedule-card">
            <div class="schedule-info">
              <div class="schedule-date">{{ s.date | date:'dd.MM.yyyy' }}</div>
              <div class="schedule-time">{{ s.startDoctorAppointment }} — {{ s.endDoctorAppointment }}</div>
            </div>
            <div class="schedule-count">{{ s.appointments.length }} приемов</div>
          </div>
        }
        @if (schedules().length === 0) {
          <div class="empty">Расписание не добавлено.</div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .page { padding: 1.5rem; max-width: 800px; margin: 0 auto; }
      .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
      .schedules-list { display: flex; flex-direction: column; gap: 0.75rem; }
      .schedule-card { display: flex; justify-content: space-between; align-items: center; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 8px; background: #ffffff; }
      .schedule-date { font-weight: 600; color: #111827; }
      .schedule-time { color: #6b7280; font-size: 0.875rem; }
      .schedule-count { color: #dc2626; font-weight: 600; }
      .empty { color: #6b7280; padding: 2rem; text-align: center; }
    `,
  ],
})
export class SchedulePage {
  private scheduleService = inject(ScheduleService);
  private modal = inject(ModalService);
  private router = inject(Router);

  readonly schedules = signal<Schedule[]>([]);

  constructor() {
    this.scheduleService.getByDay().subscribe({
      next: (s: Schedule[]) => this.schedules.set(s),
      error: () => this.schedules.set([]),
    });
  }

  openAddSchedule(): void {
    const doctorId = 1;
    const ref = this.modal.open<NewScheduleComponent>(NewScheduleComponent, {
      data: { doctorId },
      width: '420px',
    });
  }
}
