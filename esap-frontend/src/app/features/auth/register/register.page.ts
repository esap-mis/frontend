import { Component, inject, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { InputComponent } from '../../../shared/components/input/input.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent, NgIf],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header">
          <div class="auth-logo">ЕСАП</div>
          <h1>Регистрация</h1>
          <p class="auth-subtitle">Шаг {{ step() }} из 2</p>
        </div>
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">
          <!-- Шаг 1: врач -->
          <div *ngIf="step() === 1" class="step">
            <app-input
              label="Имя"
              placeholder="Имя"
              formControlName="firstName"
              [error]="firstNameError() ?? ''"
            ></app-input>
            <app-input
              label="Отчество"
              placeholder="Отчество"
              formControlName="patronymic"
            ></app-input>
            <app-input
              label="Фамилия"
              placeholder="Фамилия"
              formControlName="lastName"
              [error]="lastNameError() ?? ''"
            ></app-input>
            <div class="select-field">
              <label class="select-label">Пол</label>
              <select formControlName="gender" class="select-input">
                <option [value]="1">Мужской</option>
                <option [value]="2">Женский</option>
              </select>
            </div>
            <app-input
              label="Специализация"
              placeholder="Специализация"
              formControlName="specialization"
              [error]="specializationError() ?? ''"
            ></app-input>
          </div>
          <!-- Шаг 2: поликлиника -->
          <div *ngIf="step() === 2" class="step">
            <app-input
              label="Название поликлиники"
              placeholder="Название"
              formControlName="clinicName"
              [error]="clinicNameError() ?? ''"
            ></app-input>
            <app-input
              label="Адрес"
              placeholder="Адрес"
              formControlName="clinicAddress"
              [error]="clinicAddressError() ?? ''"
            ></app-input>
            <app-input
              label="Телефон"
              placeholder="Телефон"
              formControlName="clinicPhone"
            ></app-input>
          </div>
          <div class="auth-actions">
            @if (step() === 1) {
              <app-button variant="primary" type="button" (clicked)="nextStep()">
                Далее
              </app-button>
            } @else {
              <app-button variant="primary" type="submit" [loading]="register()">
                Зарегистрироваться
              </app-button>
            }
          </div>
          <div class="auth-footer">
            <p class="hint">Уже есть аккаунт? <a routerLink="/login">Войти</a></p>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [
    `
      .auth-page {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        background: #f3f4f6;
        padding: 1rem;
      }
      .auth-card {
        width: 100%;
        max-width: 440px;
        background: #ffffff;
        border-radius: 12px;
        padding: 2rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
      }
      .auth-header {
        text-align: center;
        margin-bottom: 1.5rem;
      }
      .auth-logo {
        font-size: 1.5rem;
        font-weight: 700;
        color: #dc2626;
      }
      .auth-header h1 {
        font-size: 1.25rem;
        margin: 0.5rem 0 0.25rem 0;
        color: #111827;
      }
      .auth-subtitle {
        font-size: 0.875rem;
        color: #6b7280;
        margin: 0;
      }
      .auth-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      .step {
        display: contents;
      }
      .select-field {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .select-label {
        font-size: 0.875rem;
        font-weight: 500;
        color: #374151;
      }
      .select-input {
        padding: 0.5rem 0.75rem;
        border: 1px solid #d1d5db;
        border-radius: 6px;
        font-size: 0.875rem;
        background: #ffffff;
      }
      .auth-actions {
        display: flex;
        gap: 0.5rem;
      }
      .auth-footer {
        margin-top: 1rem;
        text-align: center;
      }
      .hint {
        font-size: 0.875rem;
        color: #4b5563;
        margin: 0;
      }
      .hint a {
        color: #dc2626;
        text-decoration: none;
      }
      .hint a:hover {
        text-decoration: underline;
      }
    `,
  ],
})
export class RegisterPage {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private notification = inject(NotificationService);

  readonly step = signal(1);
  readonly register = signal(false);

  readonly form = this.fb.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    patronymic: [''],
    gender: [1],
    specialization: ['', [Validators.required]],
    clinicName: ['', [Validators.required]],
    clinicAddress: ['', [Validators.required]],
    clinicPhone: [''],
  });

  readonly firstNameError = signal<string | null>(null);
  readonly lastNameError = signal<string | null>(null);
  readonly specializationError = signal<string | null>(null);
  readonly clinicNameError = signal<string | null>(null);
  readonly clinicAddressError = signal<string | null>(null);

  nextStep(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.step.set(2);
  }

  onSubmit(): void {
    this.firstNameError.set(null);
    this.lastNameError.set(null);
    this.specializationError.set(null);
    this.clinicNameError.set(null);
    this.clinicAddressError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.register.set(true);
    const v = this.form.getRawValue();
    const dto = {
      clinic: {
        name: v.clinicName ?? '',
        address: v.clinicAddress ?? '',
        phoneNumber: v.clinicPhone ?? '',
      },
      doctor: {
        firstName: v.firstName ?? '',
        lastName: v.lastName ?? '',
        patronymic: v.patronymic ?? '',
        gender: Number(v.gender ?? 1),
        role: 'ROLE_DOCTOR',
        specialization: v.specialization ?? '',
      },
    };
    this.auth.registrationClinic(dto).subscribe({
      next: (res) => {
        this.register.set(false);
        this.notification.success(
          `Регистрация успешна! Логин: ${res.login}, пароль: ${res.password}`
        );
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.register.set(false);
        const msg = this.extractMessage(err);
        this.notification.error(msg);
      },
    });
  }

  private extractMessage(err: unknown): string {
    const e = err as { error?: { message?: string }; message?: string };
    if (e?.error?.message) return String(e.error.message);
    if (e?.message) return String(e.message);
    return 'Ошибка регистрации.';
  }
}
