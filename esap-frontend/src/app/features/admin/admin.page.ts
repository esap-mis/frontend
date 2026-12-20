import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface AdminStat {
  label: string;
  value: number | string;
  icon: string;
  color: string;
}

export interface AdminCard {
  title: string;
  subtitle: string;
  icon: string;
  route: string;
  color: string;
}

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="admin-page">
      <div class="admin-header">
        <div class="admin-header-content">
          <h1>Администрирование</h1>
          <p class="admin-subtitle">Управление системой ЕСАП</p>
        </div>
        <div class="admin-header-actions">
          <button class="refresh-btn" (click)="refresh()">
            <span class="refresh-icon">↻</span> Обновить
          </button>
        </div>
      </div>

      <div class="stats-grid">
        @for (stat of stats(); track stat.label) {
          <div [class]="'stat-card stat-' + stat.color">
            <div class="stat-icon">{{ stat.icon }}</div>
            <div class="stat-content">
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-label">{{ stat.label }}</div>
            </div>
          </div>
        }
      </div>

      <div class="admin-cards">
        @for (card of cards(); track card.title) {
          <a [routerLink]="card.route" [class]="'admin-card admin-card-' + card.color">
            <div class="admin-card-icon">{{ card.icon }}</div>
            <div class="admin-card-info">
              <h3 class="admin-card-title">{{ card.title }}</h3>
              <p class="admin-card-subtitle">{{ card.subtitle }}</p>
            </div>
            <div class="admin-card-arrow">›</div>
          </a>
        }
      </div>

      <div class="admin-actions">
        <h3 class="admin-section-title">Быстрые действия</h3>
        <div class="actions-grid">
          <button class="action-btn" (click)="exportUsers()">
            <span class="action-icon">📥</span>
            <span class="action-label">Экспорт пользователей</span>
          </button>
          <button class="action-btn" (click)="exportDoctors()">
            <span class="action-icon">👨‍⚕️</span>
            <span class="action-label">Экспорт врачей</span>
          </button>
          <button class="action-btn" (click)="viewLogs()">
            <span class="action-icon">📋</span>
            <span class="action-label">Просмотреть логи</span>
          </button>
          <button class="action-btn" (click)="systemStatus()">
            <span class="action-icon">🖥️</span>
            <span class="action-label">Состояние системы</span>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .admin-page {
        padding: 1.5rem;
        max-width: 1200px;
        margin: 0 auto;
        background: #f8fafc;
        min-height: calc(100vh - 60px);
      }
      .admin-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
      }
      .admin-header-content h1 {
        font-size: 1.75rem;
        font-weight: 700;
        color: #1e293b;
        margin: 0 0 0.25rem 0;
        letter-spacing: -0.025em;
      }
      .admin-subtitle {
        color: #64748b;
        font-size: 0.875rem;
        margin: 0;
      }
      .admin-header-actions {
        display: flex;
        gap: 0.5rem;
      }
      .refresh-btn {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 0.625rem 1rem;
        color: #475569;
        font-size: 0.875rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
      }
      .refresh-btn:hover {
        background: #f1f5f9;
        border-color: #2563eb;
        color: #2563eb;
      }
      .refresh-icon {
        display: inline-block;
        animation: spin 1s linear infinite;
      }
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1rem;
        margin-bottom: 2rem;
      }
      .stat-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 1.25rem 1.5rem;
        display: flex;
        align-items: center;
        gap: 1rem;
        box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .stat-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
      }
      .stat-icon {
        width: 44px;
        height: 44px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        color: #ffffff;
      }
      .stat-blue .stat-icon { background: #2563eb; }
      .stat-indigo .stat-icon { background: #4f46e5; }
      .stat-cyan .stat-icon { background: #0891b2; }
      .stat-green .stat-icon { background: #059669; }
      .stat-content .stat-value {
        font-size: 2rem;
        font-weight: 700;
        color: #0f172a;
        margin: 0 0 0.25rem 0;
        letter-spacing: -0.025em;
      }
      .stat-content .stat-label {
        font-size: 0.875rem;
        color: #64748b;
        margin: 0;
        font-weight: 500;
      }
      .admin-cards {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1rem;
        margin-bottom: 2rem;
      }
      .admin-card {
        display: flex;
        align-items: center;
        gap: 1rem;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 1.25rem 1.5rem;
        text-decoration: none;
        color: inherit;
        box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
        transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
        cursor: pointer;
      }
      .admin-card:hover {
        transform: translateY(-2px);
        border-color: #2563eb;
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
      }
      .admin-card-blue { border-left: 4px solid #2563eb; }
      .admin-card-indigo { border-left: 4px solid #4f46e5; }
      .admin-card-cyan { border-left: 4px solid #0891b2; }
      .admin-card-green { border-left: 4px solid #059669; }
      .admin-card-icon {
        width: 48px;
        height: 48px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.75rem;
        color: #ffffff;
        flex-shrink: 0;
      }
      .admin-card-blue .admin-card-icon { background: #2563eb; }
      .admin-card-indigo .admin-card-icon { background: #4f46e5; }
      .admin-card-cyan .admin-card-icon { background: #0891b2; }
      .admin-card-green .admin-card-icon { background: #059669; }
      .admin-card-info h3 {
        font-size: 1rem;
        font-weight: 600;
        color: #1e293b;
        margin: 0 0 0.25rem 0;
      }
      .admin-card-info p {
        font-size: 0.8125rem;
        color: #64748b;
        margin: 0;
      }
      .admin-card-arrow {
        font-size: 1.25rem;
        color: #cbd5e1;
        margin-left: auto;
      }
      .admin-actions {
        margin-top: 2rem;
      }
      .admin-section-title {
        font-size: 0.875rem;
        font-weight: 600;
        color: #475569;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        margin: 0 0 1rem 0;
      }
      .actions-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 0.75rem;
      }
      .action-btn {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 0.875rem 1rem;
        color: #1e293b;
        font-size: 0.875rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
        text-align: left;
      }
      .action-btn:hover {
        background: #eff6ff;
        border-color: #2563eb;
        color: #2563eb;
      }
      .action-icon {
        font-size: 1.25rem;
        flex-shrink: 0;
      }
      .action-label {
        font-weight: 500;
      }
      .empty {
        color: #64748b;
        padding: 3rem;
        text-align: center;
        font-size: 1rem;
      }
    `,
  ],
})
export class AdminPage {

  readonly stats = (): AdminStat[] => [
    { label: 'Пациентов', value: 0, icon: '👥', color: 'blue' },
    { label: 'Врачей', value: 0, icon: '👨‍⚕️', color: 'indigo' },
    { label: 'Приёмов сегодня', value: 0, icon: '📅', color: 'cyan' },
    { label: 'Медкарт', value: 0, icon: '📋', color: 'green' },
  ];

  readonly cards = (): AdminCard[] => [
    {
      title: 'Пользователи',
      subtitle: 'Управление учётными записями и ролями',
      icon: '👤',
      route: '/admin/users',
      color: 'blue',
    },
    {
      title: 'Врачи',
      subtitle: 'Справочник врачей и специальностей',
      icon: '👨‍⚕️',
      route: '/doctors',
      color: 'indigo',
    },
    {
      title: 'Пациенты',
      subtitle: 'База пациентов поликлиники',
      icon: '👥',
      route: '/patients',
      color: 'cyan',
    },
    {
      title: 'Расписание',
      subtitle: 'Управление графиками приёма врачей',
      icon: '📅',
      route: '/schedule',
      color: 'green',
    },
    {
      title: 'Медкарты',
      subtitle: 'История болезней пациентов',
      icon: '📋',
      route: '/medical-cards',
      color: 'blue',
    },
    {
      title: 'Уведомления',
      subtitle: 'Системные уведомления и алерты',
      icon: '🔔',
      route: '/notifications',
      color: 'indigo',
    },
  ];

  refresh(): void {}
  exportUsers(): void {}
  exportDoctors(): void {}
  viewLogs(): void {}
  systemStatus(): void {}
}
