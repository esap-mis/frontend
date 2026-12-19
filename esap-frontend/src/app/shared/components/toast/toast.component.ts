import { Component, computed, input, output } from '@angular/core';
import { NgIf } from '@angular/common';
import { Toast } from '../../../core/services/notification.service';

export type ToastType = 'success' | 'error' | 'info';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [NgIf],
  template: `
    <div *ngIf="toast()" class="toast" [class]="toastClasses()" role="alert" aria-live="polite">
      <span class="toast-icon">{{ icon() }}</span>
      <span class="toast-message">{{ toast()!.message }}</span>
      <button class="toast-close" (click)="dismissed.emit()">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  `,
  styles: [
    `
      .toast-icon {
        font-size: 1.25rem;
      }
      .toast-message {
        font-size: 0.875rem;
        font-weight: 500;
      }
      .toast-close {
        background: transparent;
        border: none;
        color: inherit;
        opacity: 0.7;
        cursor: pointer;
        padding: 2px;
        margin-left: auto;
      }
      .toast-close svg {
        width: 1.25rem;
        height: 1.25rem;
      }
    `,
  ],
})
export class ToastComponent {
  readonly toast = input<Toast | null>(null);
  readonly dismissed = output<void>();

  readonly toastClasses = computed(() => {
    const t = this.toast();
    if (!t) return '';
    const base =
      'toast px-4 py-3 rounded-lg shadow-lg text-white flex items-center gap-3 min-w-[300px]';
    const typeMap: Record<ToastType, string> = {
      success: 'bg-green-600',
      error: 'bg-red-600',
      info: 'bg-blue-600',
    };
    return `${base} ${typeMap[t.type as ToastType]}`;
  });

  readonly icon = computed(() => {
    const t = this.toast();
    if (!t) return '';
    const map: Record<ToastType, string> = { success: '✔', error: '✖', info: 'ℹ' };
    return map[t.type as ToastType];
  });
}
