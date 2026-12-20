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
    <div class="doctor-page">
      <div class="page-header">
        <div class="page-header-content">
          <h1>Врач</h1>
          <p class="page-subtitle">Данные врача и его расписание</p>
        </div>
        <a routerLink="/doctors" class="btn-back">← Назад к списку</a>
      </div>
      @if (doctor()) {
        <div class="doctor-card">
          <div class="doctor-header">
            <div class="doctor-avatar">{{ doctor()?.lastName?.charAt(0) }}{{ doctor()?.firstName?.charAt(0) }}</div>
            <div class="doctor-info">
              <h2 class="doctor-name">{{ doctor()?.lastName }} {{ doctor()?.firstName }} {{ doctor()?.patronymic }}</h2>
              <span class="doctor-spec-badge">{{ doctor()?.specialization }}</span>
              <span class="doctor-clinic">{{ doctor()?.clinic?.name }}</span>
            </div>
          </div>
          <div class="doctor-body">
            <div class="doctor-field">
              <span class="doctor-field-label">Специализация</span>
              <span class="doctor-field-value">{{ doctor()?.specialization }}</span>
            </div>
            <div class="doctor-field">
              <span class="doctor-field-label">Пол</span>
              <span class="doctor-field-value">{{ doctor()?.gender === 1 ? 'Мужской' : 'Женский' }}</span>
            </div>
            <div class="doctor-field">
              <span class="doctor-field-label">Клиника</span>
              <span class="doctor-field-value">{{ doctor()?.clinic?.name }}</span>
            </div>
            <div class="doctor-field">
              <span class="doctor-field-label">Приёмов</span>
              <span class="doctor-field-value">{{ doctor()?.schedules?.length ?? 0 }}</span>
            </div>
          </div>
          <div class="doctor-actions">
            <app-button variant="primary" (clicked)="editMode.set(true)">Редактировать</app-button>
          </div>
        </div>
        @if (editMode()) {
          <div class="edit-card">
            <h3 class="edit-title">Редактирование врача</h3>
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
          <h3 class="schedules-title">Расписание</h3>
          <p class="schedules-hint">Управление расписанием через модуль расписания.</p>
        </div>
      } @else {
        <div class="empty">Загрузка врача...</div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .doctor-page {
        padding: 1.5rem;
        max-width: 900px;
        margin: 0 auto;
        background: #f8fafc;
        min-height: calc(100vh - 60px);
      }
      .page-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
      }
      .page-header-content h1 {
        font-size: 1.75rem;
        font-weight: 700;
        color: #1e293b;
        margin: 0 0 0.25rem 0;
        letter-spacing: -0.025em;
      }
      .page-subtitle {
        color: #64748b;
        font-size: 0.875rem;
        margin: 0;
      }
      .btn-back {
        display: inline-flex;
        align-items: center;
        color: #2563eb;
        text-decoration: none;
        font-size: 0.875rem;
        font-weight: 500;
        transition: color 0.2s;
      }
      .btn-back:hover {
        color: #1d4ed8;
        text-decoration: underline;
      }
      .doctor-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        padding: 1.75rem 2rem;
        margin-bottom: 1.5rem;
        box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
      }
      .doctor-header {
        display: flex;
        align-items: center;
        gap: 1.25rem;
        margin-bottom: 1.5rem;
      }
      .doctor-avatar {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: linear-gradient(135deg, #2563eb, #1d4ed8);
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        font-weight: 700;
        flex-shrink: 0;
        box-shadow: 0 4px 6px -1px rgb(37 99 235 / 0.4);
      }
      .doctor-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .doctor-name {
        font-size: 1.5rem;
        font-weight: 700;
        color: #0f172a;
        margin: 0;
        letter-spacing: -0.025em;
      }
      .doctor-spec-badge {
        display: inline-flex;
        align-items: center;
        background: #eff6ff;
        color: #2563eb;
        border: 1px solid #bfdbfe;
        border-radius: 20px;
        padding: 0.25rem 0.75rem;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        width: fit-content;
      }
      .doctor-clinic {
        font-size: 0.875rem;
        color: #64748b;
      }
      .doctor-body {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 1rem;
      }
      .doctor-field {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .doctor-field-label {
        font-size: 0.75rem;
        font-weight: 600;
        color: #64748b;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .doctor-field-value {
        font-size: 0.9375rem;
        color: #334155;
        font-weight: 500;
      }
      .doctor-actions {
        display: flex;
        gap: 0.75rem;
        margin-top: 1.5rem;
      }
      .edit-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        padding: 1.75rem 2rem;
        margin-bottom: 1.5rem;
        box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
      }
      .edit-title {
        font-size: 1.125rem;
        font-weight: 600;
        color: #1e293b;
        margin: 0 0 1rem 0;
      }
      .edit-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      .form-actions {
        display: flex;
        gap: 0.75rem;
        margin-top: 0.5rem;
      }
      .schedules-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        padding: 1.5rem 2rem;
      }
      .schedules-title {
        margin: 0 0 0.5rem 0;
        font-size: 1.125rem;
        font-weight: 600;
        color: #1e293b;
      }
      .schedules-hint {
        color: #64748b;
        margin: 0;
        font-size: 0.875rem;
      }
      .empty {
        color: #64748b;
        padding: 3rem;
        text-align: center;
        font-size: 1rem;
      }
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
