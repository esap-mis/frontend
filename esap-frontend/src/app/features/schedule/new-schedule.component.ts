import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ScheduleService } from '../../core/services/schedule.service';
import { ScheduleDTO } from '../../core/models/schedule.models';
import { NotificationService } from '../../core/services/notification.service';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { InputComponent } from '../../shared/components/input/input.component';
import { ButtonComponent } from '../../shared/components/button/button.component';

export interface NewScheduleData {
  doctorId: number;
  close: () => void;
}

@Component({
  selector: 'app-new-schedule-modal',
  standalone: true,
  imports: [ReactiveFormsModule, ModalComponent, InputComponent, ButtonComponent],
  template: `
    <app-modal title="Новое расписание">
      <div modal-body>
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="schedule-form">
          <app-input label="Дата" type="date" formControlName="date" [error]="dateError() ?? ''"></app-input>
          <app-input label="Начало приема" type="time" formControlName="start" [error]="startError() ?? ''"></app-input>
          <app-input label="Конец приема" type="time" formControlName="end" [error]="endError() ?? ''"></app-input>
        </form>
      </div>
      <div modal-footer>
        <app-button variant="outline" (clicked)="data.close()">Отмена</app-button>
        <app-button variant="primary" type="submit" [loading]="creating()">Создать</app-button>
      </div>
    </app-modal>
  `,
  styles: [
    `
      .schedule-form { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 0.5rem; }
    `,
  ],
})
export class NewScheduleComponent {
  data!: NewScheduleData;
  private fb = inject(FormBuilder);
  private scheduleService = inject(ScheduleService);
  private notification = inject(NotificationService);

  readonly creating = signal(false);

  readonly form = this.fb.group({
    date: ['', [Validators.required]],
    start: ['', [Validators.required]],
    end: ['', [Validators.required]],
  });

  readonly dateError = signal<string | null>(null);
  readonly startError = signal<string | null>(null);
  readonly endError = signal<string | null>(null);

  onSubmit(): void {
    this.dateError.set(null);
    this.startError.set(null);
    this.endError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.creating.set(true);
    const dto: ScheduleDTO = {
      doctorId: this.data.doctorId,
      date: this.form.value.date ?? '',
      startDoctorAppointment: this.form.value.start ?? '',
      endDoctorAppointment: this.form.value.end ?? '',
    };
    this.scheduleService.create(dto).subscribe({
      next: () => {
        this.creating.set(false);
        this.notification.success('Расписание добавлено');
        this.data.close();
      },
      error: (err) => {
        this.creating.set(false);
        const e = err as { error?: { message?: string }; message?: string };
        const msg = e?.error?.message ?? e?.message ?? 'Ошибка создания расписания';
        this.notification.error(msg);
      },
    });
  }
}
