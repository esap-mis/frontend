import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { PatientService } from '../../../core/services/patient.service';
import { Patient } from '../../../core/models/patient.models';
import { PatientDTO } from '../../../core/models/patient.models';
import { NotificationService } from '../../../core/services/notification.service';
import { InputComponent } from '../../../shared/components/input/input.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';

@Component({
  selector: 'app-patient-detail-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, InputComponent, ButtonComponent],
  template: `
    <div class="patient-page">
      <div class="page-header">
        <div class="page-header-content">
          <h1>Пациент</h1>
          <p class="page-subtitle">Медицинская карта и личные данные</p>
        </div>
        <a routerLink="/patients" class="btn-back">← Назад к списку</a>
      </div>
      @if (patient()) {
        <div class="patient-card">
          <div class="patient-header">
            <div class="patient-avatar">{{ patient()?.lastName?.charAt(0) }}{{ patient()?.firstName?.charAt(0) }}</div>
            <div class="patient-info">
              <h2 class="patient-name">{{ patient()?.lastName }} {{ patient()?.firstName }} {{ patient()?.patronymic }}</h2>
              <span class="patient-gender-badge">{{ patient()?.gender === 1 ? 'Мужской' : 'Женский' }}</span>
            </div>
          </div>
          <div class="patient-body">
            <div class="patient-field">
              <span class="patient-field-label">Дата рождения</span>
              <span class="patient-field-value">{{ patient()?.birthDate }}</span>
            </div>
            <div class="patient-field">
              <span class="patient-field-label">Телефон</span>
              <span class="patient-field-value">{{ patient()?.phoneNumber }}</span>
            </div>
            <div class="patient-field">
              <span class="patient-field-label">E-mail</span>
              <span class="patient-field-value">{{ patient()?.email }}</span>
            </div>
            <div class="patient-field">
              <span class="patient-field-label">Адрес</span>
              <span class="patient-field-value">{{ patient()?.address }}</span>
            </div>
          </div>
          <div class="patient-actions">
            <app-button variant="primary" (clicked)="editMode.set(true)">Редактировать</app-button>
            <a [routerLink]="['/patients', patient()?.id, 'medical-card']" class="link-card">Открыть медкарту</a>
          </div>
        </div>
        @if (editMode()) {
          <div class="edit-card">
            <h3 class="edit-title">Редактирование пациента</h3>
            <form [formGroup]="form" (ngSubmit)="onSubmit()" class="edit-form">
              <app-input label="Имя" formControlName="firstName" [error]="firstNameError() ?? ''"></app-input>
              <app-input label="Отчество" formControlName="patronymic"></app-input>
              <app-input label="Фамилия" formControlName="lastName" [error]="lastNameError() ?? ''"></app-input>
              <app-input label="Дата рождения" type="date" formControlName="birthDate"></app-input>
              <app-input label="Телефон" formControlName="phoneNumber"></app-input>
              <app-input label="E-mail" type="email" formControlName="email"></app-input>
              <app-input label="Адрес" formControlName="address"></app-input>
              <div class="form-actions">
                <app-button variant="primary" type="submit" [loading]="saving()">Сохранить</app-button>
                <app-button variant="outline" type="button" (clicked)="editMode.set(false)">Отмена</app-button>
              </div>
            </form>
          </div>
        }
      } @else {
        <div class="empty">Загрузка пациента...</div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .patient-page {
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
      .patient-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        padding: 1.75rem 2rem;
        margin-bottom: 1.5rem;
        box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
      }
      .patient-header {
        display: flex;
        align-items: center;
        gap: 1.25rem;
        margin-bottom: 1.5rem;
      }
      .patient-avatar {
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
      .patient-info {
        flex: 1;
      }
      .patient-name {
        font-size: 1.5rem;
        font-weight: 700;
        color: #0f172a;
        margin: 0 0 0.5rem 0;
        letter-spacing: -0.025em;
      }
      .patient-gender-badge {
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
      }
      .patient-body {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 1rem;
      }
      .patient-field {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .patient-field-label {
        font-size: 0.75rem;
        font-weight: 600;
        color: #64748b;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .patient-field-value {
        font-size: 0.9375rem;
        color: #334155;
        font-weight: 500;
      }
      .patient-actions {
        display: flex;
        gap: 0.75rem;
        margin-top: 1.5rem;
      }
      .link-card {
        color: #2563eb;
        text-decoration: none;
        font-size: 0.875rem;
        font-weight: 500;
      }
      .link-card:hover {
        text-decoration: underline;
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
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 1rem;
      }
      .form-actions {
        grid-column: 1 / -1;
        display: flex;
        gap: 0.75rem;
        margin-top: 0.5rem;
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
export class PatientDetailPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private patientService = inject(PatientService);
  private fb = inject(FormBuilder);
  private notification = inject(NotificationService);

  readonly patient = signal<Patient | null>(null);
  readonly editMode = signal(false);
  readonly saving = signal(false);

  readonly form = this.fb.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    patronymic: [''],
    birthDate: [''],
    phoneNumber: [''],
    email: [''],
    address: [''],
  });

  readonly firstNameError = signal<string | null>(null);
  readonly lastNameError = signal<string | null>(null);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.patientService.getById(id).subscribe({
      next: (p) => {
        this.patient.set(p);
        this.form.patchValue(p);
      },
      error: () => this.notification.error('Не удалось загрузить пациента'),
    });
  }

  onSubmit(): void {
    this.firstNameError.set(null);
    this.lastNameError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const p = this.patient();
    const dto: PatientDTO = this.form.getRawValue() as PatientDTO;
    this.patientService.update(p!.id, dto).subscribe({
      next: () => {
        this.saving.set(false);
        this.editMode.set(false);
        this.notification.success('Пациент обновлен');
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
