import { Component, inject, signal } from '@angular/core';
import { DoctorService } from '../../../core/services/doctor.service';
import { Doctor } from '../../../core/models/doctor.models';
import { Page } from '../../../core/models/common.models';
import { TableComponent, TableColumn } from '../../../shared/components/table/table.component';

@Component({
  selector: 'app-doctor-list-page',
  standalone: true,
  imports: [TableComponent],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Врачи</h1>
      </div>
      <app-table
        [columns]="doctorColumns"
        [rows]="doctors()"
      ></app-table>
      @if (doctors().length === 0) {
        <div class="empty">Врачи не найдены.</div>
      }
    </div>
  `,
  styles: [
    `
      .page { padding: 1.5rem; max-width: 1200px; margin: 0 auto; }
      .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
      .empty { color: #6b7280; padding: 2rem; text-align: center; }
    `,
  ],
})
export class DoctorListPage {
  private doctorService = inject(DoctorService);

  readonly doctors = signal<Doctor[]>([]);

  readonly doctorColumns: TableColumn[] = [
    { field: 'firstName', header: 'Имя', width: '120px' },
    { field: 'lastName', header: 'Фамилия', width: '120px' },
    { field: 'patronymic', header: 'Отчество', width: '140px' },
    { field: 'specialization', header: 'Специализация', width: '180px' },
    {
      field: 'action',
      header: 'Действие',
      width: '120px',
      cell: () => '<span class="action-link">Открыть</span>',
    },
  ];

  constructor() {
    this.doctorService.getList(0).subscribe({
      next: (page: Page<Doctor>) => this.doctors.set(page.content),
      error: () => this.doctors.set([]),
    });
  }
}
