import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { DoctorService } from '../../../core/services/doctor.service';
import { Doctor } from '../../../core/models/doctor.models';
import { DoctorDTO } from '../../../core/models/doctor.models';
import { NotificationService } from '../../../core/services/notification.service';
import { InputComponent } from '../../../shared/components/input/input.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';

@Component({
  selector: 'app-doctor-detail-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, InputComponent, ButtonComponent],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Врач</h1>
        <a routerLink="/doctors" class="back">Назад к списку</a>
      </div>
      @if (doctor()) {
        <div class="doctor-card">
          <div class="doctor-info">
            <h2>{{ doctor()?.lastName }} {{ doctor()?.firstName }} {{ doctor()?.patronymic }}</h2>
            <p class="spec">{{ doctor()?.specialization }}</p>
            <p class="clinic">{{ doctor()?.clinic?.name }}</p>
          </div>
          <div class="doctor-actions">
            <app-button variant="primary" (clicked)="editMode.set(true)">Редактировать</app-button>
          </div>
        </div>
        @if (editMode()) {
          <div class="edit-card">
            <h3>Редактирование врача</h3>
            <form [formGroup]="form" (ngSubmit)="onSubmit()" class="edit-form">
              <app-input label="Имя" formControlName="firstName" [error]="firstNameError() ?? ''"></app-input>
              <app-input label="Отчество" formControlName="patronymic"></app-input>
              <app-input label="Фамилия" formControlName="lastName" [error]="lastNameError() ?? ''"></app-input>
              <app-input label="Специализация" formControlName="specialization" [error]="specializationError() ?? ''"></app-input>
              <div class="form-actions">
                <app-button variant="primary" type="submit" [loading]="saving()">Сохранить</app-button>
                <app-button variant="outline" type="button" (clicked)="editMode.set(false)">Отмена</app-button>
              </div>
            </form>
          </div>
        }
        <div class="schedules-card">
          <h3>Расписание</h3>
          <p class="schedules-hint">Управление расписанием через модуль расписания.</p>
        </div>
      } @else {
        <div class="empty">Загрузка врача...</div>
      }
    </div>
  `,
  styles: [
    `
      .page { padding: 1.5rem; max-width: 900px; margin: 0 auto; }
      .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
      .back { color: #dc2626; text-decoration: none; font-size: 0.875rem; }
      .back:hover { text-decoration: underline; }
      .doctor-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1.5rem; margin-bottom: 1rem; }
      .doctor-info h2 { margin: 0 0 0.5rem 0; font-size: 1.25rem; color: #111827; }
      .spec { color: #dc2626; font-weight: 600; margin: 0 0 0.25rem 0; }
      .clinic { color: #6b7280; margin: 0; font-size: 0.875rem; }
      .doctor-actions { margin-top: 1rem; }
      .edit-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1.5rem; margin-bottom: 1rem; }
      .edit-card h3 { margin: 0 0 1rem 0; font-size: 1.1rem; color: #111827; }
      .edit-form { display: flex; flex-direction: column; gap: 1rem; }
      .form-actions { display: flex; gap: 0.75rem; margin-top: 0.5rem; }
      .schedules-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1.5rem; }
      .schedules-card h3 { margin: 0 0 0.5rem 0; font-size: 1.1rem; color: #111827; }
      .schedules-hint { color: #6b7280; margin: 0; font-size: 0.875rem; }
      .empty { color: #6b7280; padding: 2rem; text-align: center; }
    `,
  ],
})
export class DoctorDetailPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private doctorService = inject(DoctorService);
  private fb = inject(FormBuilder);
  private notification = inject(NotificationService);

  readonly doctor = signal<Doctor | null>(null);
  readonly editMode = signal(false);
  readonly saving = signal(false);

  readonly form = this.fb.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    patronymic: [''],
    specialization: ['', [Validators.required]],
  });

  readonly firstNameError = signal<string | null>(null);
  readonly lastNameError = signal<string | null>(null);
  readonly specializationError = signal<string | null>(null);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.doctorService.getById(id).subscribe({
      next: (d) => {
        this.doctor.set(d);
        this.form.patchValue({
          firstName: d.firstName,
          lastName: d.lastName,
          patronymic: d.patronymic,
          specialization: d.specialization,
        });
      },
      error: () => this.notification.error('Не удалось загрузить врача'),
    });
  }

  onSubmit(): void {
    this.firstNameError.set(null);
    this.lastNameError.set(null);
    this.specializationError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const d = this.doctor();
    const v = this.form.getRawValue();
    const dto: DoctorDTO = {
      firstName: v.firstName ?? '',
      lastName: v.lastName ?? '',
      patronymic: v.patronymic ?? '',
      gender: d?.gender ?? 1,
      specialization: v.specialization ?? '',
    };
    this.doctorService.update(d!.id, dto).subscribe({
      next: () => {
        this.saving.set(false);
        this.editMode.set(false);
        this.notification.success('Врач обновлен');
      },
      error: (err) => {
        this.saving.set(false);
        this.notification.error(this.extractMessage(err));
      },
    });
  }

  private extractMessage(err: unknown): string {
    const e = err as { error?: { message?: string }; message?: string };
    if (e?.error?.message) return String(e.error.message);
    if (e?.message) return String(e.message);
    return 'Ошибка сохранения.';
  }
}
