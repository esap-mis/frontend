import { Component, inject, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { NotificationService } from '../../core/services/notification.service';

export interface Notification {
  id: number;
  title: string;
  body: string;
  date: string;
  read: boolean;
}

@Component({
  selector: 'app-notifications-page',
  standalone: true,
  imports: [ButtonComponent, NgIf],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Уведомления</h1>
        <app-button variant="outline" (clicked)="markAllRead()" *ngIf="unreadCount() > 0">Пометить все прочитанными</app-button>
      </div>
      <div class="count">Непрочитано: {{ unreadCount() }}</div>
      <div class="list">
        @for (n of notifications(); track n.id) {
          <div class="item" [class.unread]="!n.read" (click)="toggleRead(n)">
            <div class="item-body">
              <div class="item-title">{{ n.title }}</div>
              <div class="item-body-text">{{ n.body }}</div>
              <div class="item-date">{{ n.date }}</div>
            </div>
            <span *ngIf="!n.read" class="dot"></span>
          </div>
        }
        @if (notifications().length === 0) {
          <div class="empty">Уведомлений нет.</div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .page { padding: 1.5rem; max-width: 700px; margin: 0 auto; }
      .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
      .count { margin-bottom: 1rem; font-size: 0.875rem; color: #6b7280; }
      .list { display: flex; flex-direction: column; gap: 0.5rem; }
      .item { display: flex; justify-content: space-between; align-items: center; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 8px; background: #ffffff; cursor: pointer; transition: background 0.15s; }
      .item.unread { background: #fef3f2; border-color: #fecaca; }
      .item:hover { background: #f9fafb; }
      .item-body { flex: 1; }
      .item-title { font-weight: 600; color: #111827; margin: 0 0 0.25rem 0; }
      .item-body-text { color: #374151; font-size: 0.875rem; margin: 0 0 0.25rem 0; }
      .item-date { font-size: 0.75rem; color: #9ca3af; }
      .dot { width: 8px; height: 8px; background: #dc2626; border-radius: 50%; flex-shrink: 0; margin-left: 0.5rem; }
      .empty { color: #6b7280; padding: 2rem; text-align: center; }
    `,
  ],
})
export class NotificationsPage {
  private notification = inject(NotificationService);

  readonly notifications = signal<Notification[]>([
    { id: 1, title: 'Новая запись на прием', body: 'Пациент Иванов И.И. записан на 10:00', date: '19.12.2026 09:00', read: false },
    { id: 2, title: 'Напоминание о приеме', body: 'Ваш прием у врача Петрова через 30 минут', date: '18.12.2026 14:30', read: true },
  ]);

  readonly unreadCount = () => this.notifications().filter((n) => !n.read).length;

  toggleRead(n: Notification): void {
    n.read = true;
    this.notifications.update((list) => [...list]);
  }

  markAllRead(): void {
    this.notifications.update((list) => list.map((n) => ({ ...n, read: true })));
  }
}
