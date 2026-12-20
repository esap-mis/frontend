import { Component, inject, OnDestroy, signal, effect } from '@angular/core';
import { NotificationService, Toast } from '../../../core/services/notification.service';
import { ToastComponent } from './toast.component';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [ToastComponent],
  template: `
    <div class="toast-container">
      @for (t of toasts(); track t.id) {
        <app-toast [toast]="t" (dismissed)="remove(t.id)" />
      }
    </div>
  `,
  styles: [
    `
      .toast-container {
        position: fixed;
        bottom: 1.5rem;
        right: 1.5rem;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        pointer-events: none;
        max-height: 60vh;
        overflow-y: auto;
      }
    `,
  ],
})
export class ToastContainerComponent {
  private notification = inject(NotificationService);
  readonly toasts = signal<Toast[]>([]);

  constructor() {
    effect(() => {
      this.toasts.set(this.notification.toasts$());
    });
  }

  remove(id: string): void {
    this.notification.remove(id);
  }
}
