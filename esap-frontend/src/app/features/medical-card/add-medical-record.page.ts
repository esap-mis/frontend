import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MedicalCardService } from '../../core/services/medical-card.service';
import { PatientService } from '../../core/services/patient.service';
import { SaveMedicalRecordDTO } from '../../core/models/medical-record.models';
import { NotificationService } from '../../core/services/notification.service';
import { InputComponent } from '../../shared/components/input/input.component';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'app-add-medical-record-page',
  standalone: true,
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Добавление записи в медкарту</h1>
        <a routerLink="/patients" class="back">Назад к списку</a>
      </div>
      @if (patient()) {
        <div class="patient-header">
          <h2>{{ patient()?.lastName }} {{ patient()?.firstName }} {{ patient()?.patronymic }}</h2>
          <p class="patient-sub">{{ patient()?.birthDate }}, {{ patient()?.gender === 1 ? 'Мужской' : 'Женский' }}</p>
        </div>
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="record-form">
          <app-input label="Запись (жалобы, осмотр)" formControlName="record" [error]="recordError() ?? ''"></app-input>
          <h3 class="analyses-title">Анализы</h3>
          <div class="analysis-list">
            @for (item of analyses(); track item) {
              <div class="analysis-row">
                <app-input placeholder="Название анализа" [(value)]="item.name"></app-input>
                <app-button variant="danger" size="sm" type="button" (clicked)="removeAnalysis(item)">Удалить</app-button>
              </div>
            }
          </div>
          <app-button variant="outline" type="button" (clicked)="addAnalysis()">Добавить анализ</app-button>
          <div class="form-actions">
            <app-button variant="primary" type="submit" [loading]="saving()">Сохранить</app-button>
            <app-button variant="outline" type="button" (clicked)="back()">Отмена</app-button>
          </div>
          @if (saveError()) {
            <p class="error-msg">{{ saveError() }}</p>
          }
        </form>
      } @else {
        <div class="empty">Загрузка пациента...</div>
      }
    </div>
  `,
  styles: [
    `
      .page { padding: 1.5rem; max-width: 700px; margin: 0 auto; }
      .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
      .back { color: #dc2626; text-decoration: none; font-size: 0.875rem; }
      .back:hover { text-decoration: underline; }
      .patient-header { margin-bottom: 1rem; }
      .patient-header h2 { margin: 0 0 0.25rem 0; font-size: 1.25rem; color: #111827; }
      .patient-sub { margin: 0; color: #6b7280; font-size: 0.875rem; }
      .record-form { background: #ffffff; padding: 1.5rem; border-radius: 10px; border: 1px solid #e5e7eb; display: flex; flex-direction: column; gap: 1rem; }
      .analyses-title { margin: 0 0 0.5rem 0; font-size: 1rem; color: #111827; }
      .analysis-list { display: flex; flex-direction: column; gap: 0.5rem; }
      .analysis-row { display: flex; gap: 0.5rem; align-items: flex-end; }
      .analysis-row > * { flex: 1; }
      .form-actions { display: flex; gap: 0.75rem; margin-top: 0.5rem; }
      .error-msg { color: #dc2626; font-size: 0.875rem; margin-top: 0.5rem; }
      .empty { color: #6b7280; padding: 2rem; text-align: center; }
    `,
  ],
})
export class AddMedicalRecordPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cardService = inject(MedicalCardService);
  private patientService = inject(PatientService);
  private fb = inject(FormBuilder);
  private notification = inject(NotificationService);

  readonly patientId = Number(this.route.snapshot.paramMap.get('id'));
  readonly patient = signal<any | null>(null);
  readonly saving = signal(false);
  readonly saveError = signal<string | null>(null);

  readonly analyses = signal<{ name: string }[]>([{ name: '' }]);

  readonly form = this.fb.group({
    record: ['', [Validators.required]],
  });

  readonly recordError = signal<string | null>(null);

  constructor() {
    this.patientService.getById(this.patientId).subscribe({
      next: (p) => this.patient.set(p),
      error: () => this.patient.set(null),
    });
  }

  addAnalysis(): void {
    this.analyses.update((list) => [...list, { name: '' }]);
  }

  removeAnalysis(item: { name: string }): void {
    this.analyses.update((list) => list.filter((x) => x !== item));
  }

  onSubmit(): void {
    this.recordError.set(null);
    this.saveError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const dto: SaveMedicalRecordDTO = {
      record: this.form.value.record ?? '',
      fioAndSpecializationDoctor: this.patient()?.lastName ?? 'Врач',
      date: new Date().toISOString(),
      analyzes: this.analyses().filter((a) => a.name.trim() !== ''),
    };
    this.cardService.saveRecord(this.patientId, dto).subscribe({
      next: () => {
        this.saving.set(false);
        this.notification.success('Запись сохранена в медкарту');
        this.router.navigate(['/patients', this.patientId, 'medical-card']);
      },
      error: (err) => {
        this.saving.set(false);
        const e = err as { error?: { message?: string }; message?: string };
        const msg = e?.error?.message ?? e?.message ?? 'Ошибка сохранения';
        this.saveError.set(msg);
        this.notification.error(msg);
      },
    });
  }

  back(): void {
    this.router.navigate(['/patients', this.patientId, 'medical-card']);
  }
}
