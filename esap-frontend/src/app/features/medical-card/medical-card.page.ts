import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MedicalCardService } from '../../core/services/medical-card.service';
import { MedicalCard } from '../../core/models/medical-record.models';
import { PatientService } from '../../core/services/patient.service';
import { Patient } from '../../core/models/patient.models';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { TableComponent, TableColumn } from '../../shared/components/table/table.component';

@Component({
  selector: 'app-medical-card-page',
  standalone: true,
  imports: [ButtonComponent, TableComponent, RouterLink],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Медкарта пациента</h1>
        <a routerLink="/patients" class="back">Назад к пациентам</a>
      </div>
      @if (patient()) {
        <div class="patient-info">
          <h2>{{ patient()?.lastName }} {{ patient()?.firstName }} {{ patient()?.patronymic }}</h2>
          <p class="detail"><strong>Дата рождения:</strong> {{ patient()?.birthDate }}</p>
          <p class="detail"><strong>Пол:</strong> {{ patient()?.gender === 1 ? 'Мужской' : 'Женский' }}</p>
        </div>
      }
      <div class="records-card">
        <h3>История болезни</h3>
        <app-table [columns]="recordColumns" [rows]="records()"></app-table>
        <div class="add-record">
          <a [routerLink]="['/patients', patientId, 'medical-record/add']" class="add-link">+ Добавить запись</a>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .page { padding: 1.5rem; max-width: 900px; margin: 0 auto; }
      .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
      .back { color: #dc2626; text-decoration: none; font-size: 0.875rem; }
      .back:hover { text-decoration: underline; }
      .patient-info { margin-bottom: 1rem; }
      .patient-info h2 { margin: 0 0 0.5rem 0; font-size: 1.25rem; color: #111827; }
      .detail { margin: 0.25rem 0; color: #374151; font-size: 0.9rem; }
      .records-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1.5rem; }
      .records-card h3 { margin: 0 0 1rem 0; font-size: 1.1rem; color: #111827; }
      .add-record { margin-top: 1rem; }
      .add-link { color: #2563eb; text-decoration: none; font-size: 0.875rem; }
      .add-link:hover { text-decoration: underline; }
    `,
  ],
})
export class MedicalCardPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cardService = inject(MedicalCardService);
  private patientService = inject(PatientService);

  readonly patientId = Number(this.route.snapshot.paramMap.get('id'));
  readonly patient = signal<Patient | null>(null);
  readonly records = signal<any[]>([]);

  readonly recordColumns: TableColumn[] = [
    { field: 'date', header: 'Дата', width: '140px' },
    { field: 'fioAndSpecializationDoctor', header: 'Врач', width: '260px' },
    { field: 'record', header: 'Запись', width: '300px' },
  ];

  constructor() {
    this.patientService.getById(this.patientId).subscribe({
      next: (p) => this.patient.set(p),
      error: () => this.patient.set(null),
    });
    this.cardService.getByPatient(this.patientId).subscribe({
      next: (card) => this.records.set(card?.medicalRecord ?? []),
      error: () => this.records.set([]),
    });
  }
}
