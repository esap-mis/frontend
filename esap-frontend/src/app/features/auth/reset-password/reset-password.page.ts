import { Component, inject, signal } from '@angular/core';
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
  selector: 'app-reset-password-page',
  standalone: true,
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header">
          <div class="auth-logo">ЕСАП</div>
          <h1>Сброс пароля</h1>
          <p class="auth-subtitle">Восстановление доступа</p>
        </div>
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">
          <app-input
            label="Логин"
            placeholder="Логин"
            formControlName="login"
            [error]="loginError() ?? ''"
          ></app-input>
          <app-input
            label="Новый пароль"
            placeholder="Новый пароль"
            type="password"
            formControlName="password"
            [error]="passwordError() ?? ''"
          ></app-input>
          <app-input
            label="Подтвердите пароль"
            placeholder="Подтвердите пароль"
            type="password"
            formControlName="confirmPassword"
            [error]="confirmError() ?? ''"
          ></app-input>
          <div class="auth-actions">
            <app-button variant="primary" type="submit" [loading]="resetting()">
              Сбросить пароль
            </app-button>
          </div>
          <div class="auth-footer">
            <p class="hint"><a routerLink="/login">Назад к входу</a></p>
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
        max-width: 420px;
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
export class ResetPasswordPage {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private notification = inject(NotificationService);

  readonly resetting = signal(false);

  readonly form = this.fb.group(
    {
      login: ['', [Validators.required]],
      password: ['', [Validators.required]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: this.passwordsMatch }
  );

  readonly loginError = signal<string | null>(null);
  readonly passwordError = signal<string | null>(null);
  readonly confirmError = signal<string | null>(null);

  private passwordsMatch(group: any) {
    const p = group.get('password')?.value;
    const c = group.get('confirmPassword')?.value;
    return p === c ? null : { mismatch: true };
  }

  onSubmit(): void {
    this.loginError.set(null);
    this.passwordError.set(null);
    this.confirmError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.resetting.set(true);
    const { login, password } = this.form.getRawValue();
    this.auth
      .resetPassword({ login: login ?? '', password: password ?? '' })
      .subscribe({
        next: () => {
          this.resetting.set(false);
          this.notification.success('Пароль успешно изменен!');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.resetting.set(false);
          const msg = this.extractMessage(err);
          this.notification.error(msg);
          this.loginError.set(msg);
        },
      });
  }

  private extractMessage(err: unknown): string {
    const e = err as { error?: { message?: string }; message?: string };
    if (e?.error?.message) return String(e.error.message);
    if (e?.message) return String(e.message);
    return 'Ошибка сброса пароля.';
  }
}
