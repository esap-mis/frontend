import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ScheduleService } from '../../core/services/schedule.service';
import { PatientService } from '../../core/services/patient.service';
import { AppointmentDTO } from '../../core/models/appointment.models';
import { Patient } from '../../core/models/patient.models';
import { NotificationService } from '../../core/services/notification.service';
import { InputComponent } from '../../shared/components/input/input.component';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'app-book-appointment-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, InputComponent, ButtonComponent],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Запись на прием</h1>
        <a routerLink="/schedule" class="back">Назад к расписанию</a>
      </div>
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="book-form">
        <app-input label="Дата приема" formControlName="date" [error]="dateError() ?? ''"></app-input>
        <app-input label="Время начала" formControlName="start" [error]="startError() ?? ''"></app-input>
        <div class="select-field">
          <label class="select-label">Пациент</label>
          <select formControlName="patientId" class="select-input">
            <option value="">Выберите пациента</option>
            @for (p of patients(); track p.id) {
              <option [value]="p.id">
                {{ p.lastName }} {{ p.firstName }} {{ p.patronymic }}
              </option>
            }
          </select>
        </div>
        <div class="form-actions">
          <app-button variant="primary" type="submit" [loading]="booking()">Записать</app-button>
          <app-button variant="outline" type="button" (clicked)="back()">Отмена</app-button>
        </div>
        @if (bookError()) {
          <p class="error-msg">{{ bookError() }}</p>
        }
      </form>
    </div>
  `,
  styles: [
    `
      .page { padding: 1.5rem; max-width: 600px; margin: 0 auto; }
      .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
      .back { color: #dc2626; text-decoration: none; font-size: 0.875rem; }
      .back:hover { text-decoration: underline; }
      .book-form { background: #ffffff; padding: 1.5rem; border-radius: 10px; border: 1px solid #e5e7eb; display: flex; flex-direction: column; gap: 1rem; }
      .select-field { display: flex; flex-direction: column; gap: 0.5rem; }
      .select-label { font-size: 0.875rem; font-weight: 500; color: #374151; }
      .select-input { padding: 0.5rem 0.75rem; border: 1px solid #d1d5db; border-radius: 6px; font-size: 0.875rem; }
      .form-actions { display: flex; gap: 0.75rem; margin-top: 0.5rem; }
      .error-msg { color: #dc2626; font-size: 0.875rem; margin-top: 0.5rem; }
    `,
  ],
})
export class BookAppointmentPage {
  private fb = inject(FormBuilder);
  private scheduleService = inject(ScheduleService);
  private patientService = inject(PatientService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private notification = inject(NotificationService);

  readonly booking = signal(false);
  readonly bookError = signal<string | null>(null);
  readonly patients = signal<Patient[]>([]);

  readonly scheduleId = Number(this.route.snapshot.queryParamMap.get('scheduleId')) || 0;

  readonly form = this.fb.group({
    date: ['', [Validators.required]],
    start: ['', [Validators.required]],
    patientId: ['', [Validators.required]],
  });

  readonly dateError = signal<string | null>(null);
  readonly startError = signal<string | null>(null);

  constructor() {
    this.patientService.getList(0).subscribe({
      next: (p) => this.patients.set(p.content),
      error: () => this.patients.set([]),
    });
  }

  onSubmit(): void {
    this.dateError.set(null);
    this.startError.set(null);
    this.bookError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.booking.set(true);
    const dto: AppointmentDTO = {
      patientId: Number(this.form.value.patientId),
      date: this.form.value.date ?? '',
      startAppointments: this.form.value.start ?? '',
    };
    this.scheduleService.addAppointment(this.scheduleId, dto).subscribe({
      next: () => {
        this.booking.set(false);
        this.notification.success('Пациент записан на прием');
        this.router.navigate(['/queue']);
      },
      error: (err) => {
        this.booking.set(false);
        const e = err as { error?: { message?: string }; message?: string };
        const msg = e?.error?.message ?? e?.message ?? 'Ошибка записи';
        this.bookError.set(msg);
        this.notification.error(msg);
      },
    });
  }

  back(): void {
    this.router.navigate(['/schedule']);
  }
}
