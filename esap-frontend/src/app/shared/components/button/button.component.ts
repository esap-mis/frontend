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
      [class]="'btn-' + variant() + ' btn-' + size()"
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

  onClick(): void {
    if (this.disabled()) {
      return;
    }
    this.clicked.emit();
  }
}
