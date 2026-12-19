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
    <div class="page">
      <div class="page-header">
        <h1>Пациент</h1>
        <a routerLink="/patients" class="back">Назад к списку</a>
      </div>
      @if (patient()) {
        <div class="patient-card">
          <div class="patient-info">
            <h2>{{ patient()?.lastName }} {{ patient()?.firstName }} {{ patient()?.patronymic }}</h2>
            <p class="field"><strong>Дата рождения:</strong> {{ patient()?.birthDate }}</p>
            <p class="field"><strong>Пол:</strong> {{ patient()?.gender === 1 ? 'Мужской' : 'Женский' }}</p>
            <p class="field"><strong>Телефон:</strong> {{ patient()?.phoneNumber }}</p>
            <p class="field"><strong>E-mail:</strong> {{ patient()?.email }}</p>
            <p class="field"><strong>Адрес:</strong> {{ patient()?.address }}</p>
          </div>
          <div class="patient-actions">
            <app-button variant="primary" (clicked)="editMode.set(true)">Редактировать</app-button>
            <a [routerLink]="['/patients', patient()?.id, 'medical-card']" class="card-link">Открыть медкарту</a>
          </div>
        </div>
        @if (editMode()) {
          <div class="edit-card">
            <h3>Редактирование пациента</h3>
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
      .page { padding: 1.5rem; max-width: 900px; margin: 0 auto; }
      .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
      .back { color: #dc2626; text-decoration: none; font-size: 0.875rem; }
      .back:hover { text-decoration: underline; }
      .card-link { color: #2563eb; text-decoration: none; font-size: 0.875rem; margin-left: 0.75rem; }
      .card-link:hover { text-decoration: underline; }
      .patient-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1.5rem; margin-bottom: 1rem; }
      .patient-info h2 { margin: 0 0 1rem 0; font-size: 1.25rem; color: #111827; }
      .field { margin: 0.35rem 0; color: #374151; font-size: 0.9rem; }
      .patient-actions { margin-top: 1rem; display: flex; gap: 0.5rem; align-items: center; }
      .edit-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1.5rem; margin-bottom: 1rem; }
      .edit-card h3 { margin: 0 0 1rem 0; font-size: 1.1rem; color: #111827; }
      .edit-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; }
      .form-actions { grid-column: 1 / -1; display: flex; gap: 0.75rem; margin-top: 0.5rem; }
      .empty { color: #6b7280; padding: 2rem; text-align: center; }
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
