import { Component, inject, signal, OnInit, input, OnDestroy } from '@angular/core';
import { NgIf } from '@angular/common';
import { OverlayRef } from '@angular/cdk/overlay';
import { ButtonComponent } from '../button/button.component';
import { ModalService } from '../../services/modal.service';

export interface ModalData {
  close?: () => void;
  [key: string]: unknown;
}

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [ButtonComponent, NgIf],
  template: `
    <div class="modal-panel" role="dialog" aria-modal="true" [attr.aria-label]="title()">
      <div class="modal-header">
        <h2 class="modal-title">{{ title() }}</h2>
        <app-button variant="outline" size="sm" (clicked)="onClose()">
          <svg class="close-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </app-button>
      </div>
      <div class="modal-body"><ng-content select="[modal-body]"></ng-content></div>
      <div *ngIf="hasFooter()" class="modal-footer">
        <ng-content select="[modal-footer]"></ng-content>
      </div>
    </div>
  `,
  styles: [
    `
      .modal-panel {
        background: #ffffff;
        border-radius: 12px;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
        border: 1px solid #e5e7eb;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        animation: fadeIn 0.2s ease-out forwards;
      }
      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(-8px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .modal-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1.5rem 1.5rem 1rem 1.5rem;
        border-bottom: 1px solid #e5e7eb;
      }
      .modal-title {
        font-size: 1.25rem;
        font-weight: 600;
        color: #111827;
        margin: 0;
      }
      .modal-body {
        padding: 1rem 1.5rem 1.5rem 1.5rem;
        overflow-y: auto;
      }
      .modal-footer {
        display: flex;
        justify-content: flex-end;
        gap: 0.75rem;
        padding: 1rem 1.5rem 1.5rem 1.5rem;
        border-top: 1px solid #e5e7eb;
        background: #f9fafb;
      }
      .close-icon {
        width: 1.25rem;
        height: 1.25rem;
        color: #6b7280;
      }
    `,
  ],
})
export class ModalComponent implements OnInit, OnDestroy {
  readonly modal = inject(ModalService);
  readonly title = input('');

  private overlayRef?: OverlayRef;
  private readonly escListener = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      this.close();
    }
  };

  ngOnInit(): void {
    const data = (this as any).data as ModalData | undefined;
    if (data?.close) {
      this.close = data.close;
    }
    document.addEventListener('keydown', this.escListener);
  }

  ngOnDestroy(): void {
    document.removeEventListener('keydown', this.escListener);
  }

  setOverlayRef(ref: OverlayRef): void {
    this.overlayRef = ref;
  }

  close = (): void => {
    if (this.overlayRef) {
      this.modal.close(this.overlayRef);
    }
  };

  onClose(): void {
    this.close();
  }

  hasFooter(): boolean {
    return false;
  }
}
