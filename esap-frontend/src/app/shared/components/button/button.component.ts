import { Component, computed, input, output } from '@angular/core';
import { NgIf } from '@angular/common';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [NgIf],
  template: `
    <button
      [attr.type]="type()"
      [class]="buttonClasses()"
      [disabled]="disabled() || loading()"
      (click)="onClick()"
    >
      <span *ngIf="loading()" class="spinner-sm"></span>
      <span *ngIf="!loading()"><ng-content></ng-content></span>
    </button>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
      }
      .spinner-sm {
        width: 14px;
        height: 14px;
        border: 2px solid currentColor;
        border-top: transparent;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
        display: inline-block;
      }
      .mr-2 {
        margin-right: 6px;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `,
  ],
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly disabled = input(false);
  readonly loading = input(false);
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly clicked = output<void>();

  readonly buttonClasses = computed(() => {
    const base =
      'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
    const sizeMap = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
    };
    const variantMap: Record<ButtonVariant, string> = {
      primary: 'bg-esap-red text-white hover:bg-esap-redDark focus:ring-esap-red',
      secondary:
        'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-gray-400',
      outline:
        'border border-esap-red text-esap-red hover:bg-esap-red hover:text-white focus:ring-esap-red',
      danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600',
      success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-600',
    };
    return `${base} ${sizeMap[this.size()]} ${variantMap[this.variant()]}`;
  });

  onClick(): void {
    if (this.disabled()) {
      return;
    }
    this.clicked.emit();
  }
}
