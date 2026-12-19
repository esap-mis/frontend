import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PatientService } from '../../../core/services/patient.service';
import { Patient } from '../../../core/models/patient.models';
import { Page } from '../../../core/models/common.models';
import { TableComponent, TableColumn } from '../../../shared/components/table/table.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { InputComponent } from '../../../shared/components/input/input.component';

@Component({
  selector: 'app-patient-list-page',
  standalone: true,
  imports: [TableComponent, ButtonComponent, InputComponent],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Пациенты</h1>
        <div class="search-bar">
          <app-input label="Поиск пациента" placeholder="Фамилия Имя Отчество" [(value)]="searchTerm"></app-input>
          <app-button variant="primary" (clicked)="search()">Поиск</app-button>
          <app-button variant="outline" (clicked)="reset()">Сбросить</app-button>
          <app-button variant="primary" (clicked)="addPatient()">Добавить пациента</app-button>
        </div>
      </div>
      <app-table [columns]="patientColumns" [rows]="patients()"></app-table>
      @if (patients().length === 0) {
        <div class="empty">Пациенты не найдены.</div>
      }
    </div>
  `,
  styles: [
    `
      .page { padding: 1.5rem; max-width: 1200px; margin: 0 auto; }
      .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 1rem; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
      .search-bar { display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap; }
      .empty { color: #6b7280; padding: 2rem; text-align: center; }
    `,
  ],
})
export class PatientListPage {
  private patientService = inject(PatientService);
  private router = inject(Router);

  readonly patients = signal<Patient[]>([]);
  readonly searchTerm = signal('');

  readonly patientColumns: TableColumn[] = [
    { field: 'firstName', header: 'Имя', width: '120px' },
    { field: 'lastName', header: 'Фамилия', width: '120px' },
    { field: 'patronymic', header: 'Отчество', width: '140px' },
    { field: 'phoneNumber', header: 'Телефон', width: '140px' },
    {
      field: 'action',
      header: 'Действие',
      width: '160px',
      cell: (row: Patient) => `<span class="action-link">Карта</span>`,
    },
  ];

  constructor() {
    this.load(0);
  }

  load(page: number): void {
    this.patientService.getList(page).subscribe({
      next: (p: Page<Patient>) => this.patients.set(p.content),
      error: () => this.patients.set([]),
    });
  }

  search(): void {
    const term = this.searchTerm().trim();
    const parts = term.split(/\s+/).filter(Boolean);
    const firstName = parts[0] ?? '';
    const lastName = parts[1] ?? '';
    const patronymic = parts[2] ?? '';
    this.patientService.search(firstName, lastName, patronymic).subscribe({
      next: (p: Page<Patient>) => this.patients.set(p.content),
      error: () => this.patients.set([]),
    });
  }

  reset(): void {
    this.searchTerm.set('');
    this.load(0);
  }

  addPatient(): void {
    this.router.navigate(['/patients/new']);
  }
}
