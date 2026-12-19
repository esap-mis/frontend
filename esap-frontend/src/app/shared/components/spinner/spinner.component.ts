import { Component, input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [NgIf],
  template: `
    <div class="spinner-overlay" [class.hidden]="!loading()">
      <div class="spinner">
        <div class="spinner-ring"></div>
      </div>
        <span *ngIf="message()" class="spinner-message">{{ message() }}</span>
    </div>
  `,
  styles: [
    `
      .spinner-overlay {
        position: fixed;
        inset: 0;
        z-index: 10000;
        background: rgba(255, 255, 255, 0.6);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.75rem;
        backdrop-filter: blur(2px);
      }
      .spinner-overlay.hidden {
        display: none;
      }
      .spinner {
        width: 40px;
        height: 40px;
        position: relative;
      }
      .spinner-ring {
        width: 100%;
        height: 100%;
        border: 4px solid #e5e7eb;
        border-top: 4px solid #dc2626;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }
      .spinner-message {
        font-size: 0.875rem;
        color: #374151;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `,
  ],
})
export class SpinnerComponent {
  readonly loading = input(false);
  readonly message = input('Загрузка...');
}
