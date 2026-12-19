import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { PatientService } from '../../../core/services/patient.service';
import { PatientDTO } from '../../../core/models/patient.models';
import { NotificationService } from '../../../core/services/notification.service';
import { InputComponent } from '../../../shared/components/input/input.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';

@Component({
  selector: 'app-new-patient-page',
  standalone: true,
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Новый пациент</h1>
        <a routerLink="/patients" class="back">Назад к списку</a>
      </div>
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="create-form">
        <app-input label="Имя" formControlName="firstName" [error]="firstNameError() ?? ''"></app-input>
        <app-input label="Отчество" formControlName="patronymic"></app-input>
        <app-input label="Фамилия" formControlName="lastName" [error]="lastNameError() ?? ''"></app-input>
        <app-input label="Дата рождения" type="date" formControlName="birthDate"></app-input>
        <div class="select-field">
          <label class="select-label">Пол</label>
          <select formControlName="gender" class="select-input">
            <option [value]="1">Мужской</option>
            <option [value]="2">Женский</option>
          </select>
        </div>
        <app-input label="E-mail" type="email" formControlName="email"></app-input>
        <app-input label="Телефон" formControlName="phoneNumber"></app-input>
        <app-input label="Адрес" formControlName="address"></app-input>
        <div class="form-actions">
          <app-button variant="primary" type="submit" [loading]="creating()">Добавить</app-button>
          <app-button variant="outline" type="button" (clicked)="back()">Отмена</app-button>
        </div>
        @if (saveError()) {
          <p class="error-msg">{{ saveError() }}</p>
        }
      </form>
    </div>
  `,
  styles: [
    `
      .page { padding: 1.5rem; max-width: 700px; margin: 0 auto; }
      .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
      .back { color: #dc2626; text-decoration: none; font-size: 0.875rem; }
      .back:hover { text-decoration: underline; }
      .create-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; background: #ffffff; padding: 1.5rem; border-radius: 10px; border: 1px solid #e5e7eb; }
      .select-field { grid-column: 1 / -1; display: flex; flex-direction: column; gap: 0.5rem; }
      .select-label { font-size: 0.875rem; font-weight: 500; color: #374151; }
      .select-input { padding: 0.5rem 0.75rem; border: 1px solid #d1d5db; border-radius: 6px; font-size: 0.875rem; }
      .form-actions { grid-column: 1 / -1; display: flex; gap: 0.75rem; margin-top: 0.5rem; }
      .error-msg { color: #dc2626; font-size: 0.875rem; margin-top: 0.75rem; }
    `,
  ],
})
export class NewPatientPage {
  private fb = inject(FormBuilder);
  private patientService = inject(PatientService);
  private router = inject(Router);
  private notification = inject(NotificationService);

  readonly creating = signal(false);
  readonly saveError = signal<string | null>(null);

  readonly form = this.fb.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    patronymic: [''],
    birthDate: [''],
    gender: [1],
    email: [''],
    phoneNumber: [''],
    address: [''],
  });

  readonly firstNameError = signal<string | null>(null);
  readonly lastNameError = signal<string | null>(null);

  onSubmit(): void {
    this.firstNameError.set(null);
    this.lastNameError.set(null);
    this.saveError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.creating.set(true);
    const dto: PatientDTO = this.form.getRawValue() as PatientDTO;
    this.patientService.create(dto).subscribe({
      next: () => {
        this.creating.set(false);
        this.notification.success('Пациент успешно добавлен');
        this.router.navigate(['/patients']);
      },
      error: (err) => {
        this.creating.set(false);
        const msg = this.extractMessage(err);
        this.saveError.set(msg);
        this.notification.error(msg);
      },
    });
  }

  back(): void {
    this.router.navigate(['/patients']);
  }

  private extractMessage(err: unknown): string {
    const e = err as { error?: { message?: string }; message?: string };
    if (e?.error?.message) return String(e.error.message);
    if (e?.message) return String(e.message);
    return 'Ошибка добавления пациента.';
  }
}
