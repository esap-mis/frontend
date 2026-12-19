import { Component, inject, signal } from '@angular/core';
import { PatientService } from '../../core/services/patient.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [],
  template: `
    <div class="home-page">
      <div class="home-header">
        <h1>Главная</h1>
        <p class="home-subtitle">Панель управления поликлиникой</p>
      </div>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">{{ stats().patientsCount }}</div>
          <div class="stat-label">Пациентов</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ stats().appointmentsToday }}</div>
          <div class="stat-label">Приемов сегодня</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ stats().doctorsCount }}</div>
          <div class="stat-label">Врачей</div>
        </div>
      </div>
      <div class="charts">
        <div class="chart-card">
          <h3>Пациенты по полу</h3>
          <div class="chart-placeholder">Диаграмма по полу</div>
        </div>
        <div class="chart-card">
          <h3>Пациенты по возрасту</h3>
          <div class="chart-placeholder">Диаграмма по возрасту</div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .home-page { padding: 1.5rem; max-width: 1200px; margin: 0 auto; }
      .home-header { margin-bottom: 1.5rem; }
      .home-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0 0 0.25rem 0; }
      .home-subtitle { color: #6b7280; margin: 0; }
      .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1.5rem; }
      .stat-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1.25rem; display: flex; flex-direction: column; gap: 0.5rem; }
      .stat-value { font-size: 1.75rem; font-weight: 700; color: #111827; }
      .stat-label { font-size: 0.875rem; color: #6b7280; }
      .stat-label { color: #6b7280; }
      .charts { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; }
      .chart-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1.25rem; min-height: 220px; }
      .chart-card h3 { margin: 0 0 0.75rem 0; font-size: 1rem; color: #111827; }
      .chart-placeholder { color: #9ca3af; font-size: 0.875rem; display: flex; align-items: center; justify-content: center; height: 120px; }
    `,
  ],
})
export class HomePage {
  private patientService = inject(PatientService);
  readonly stats = signal({
    patientsCount: 0,
    appointmentsToday: 0,
    doctorsCount: 0,
  });

  constructor() {
    this.patientService.getCount().subscribe({
      next: (c) => this.stats.set({ ...this.stats(), patientsCount: c }),
      error: () => {},
    });
  }
}
