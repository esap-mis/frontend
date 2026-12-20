import { Component, input, output } from '@angular/core';
import { NgIf } from '@angular/common';
export interface MenuItem {
  label?: string;
  separator?: boolean;
  icon?: string;
  onClick?: () => void;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [NgIf],
  template: `
    <div class="menu-panel" role="menu">
      @for (item of items(); track item.label ?? item.separator) {
        @if (item.separator) {
          <div class="menu-divider" role="separator"></div>
        } @else {
          <div
            class="menu-item"
            role="menuitem"
            (click)="onItemClick(item)"
          >
            <span *ngIf="item.icon" class="menu-icon">{{ item.icon }}</span>
            <span class="menu-label">{{ item.label }}</span>
          </div>
        }
      }
    </div>
  `,
  styles: [
    `
      .menu-panel {
        background: #ffffff;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
        padding: 0.5rem;
        min-width: 180px;
        animation: fadeIn 0.15s ease-out forwards;
      }
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-4px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .menu-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 0.75rem;
        border-radius: 6px;
        color: #374151;
        font-size: 0.875rem;
        cursor: pointer;
        transition: background 0.15s;
      }
      .menu-item:hover {
        background: #f3f4f6;
        color: #111827;
      }
      .menu-icon {
        width: 1.25rem;
        text-align: center;
      }
      .menu-divider {
        height: 1px;
        background: #e5e7eb;
        margin: 0.25rem 0;
      }
    `,
  ],
})
export class MenuComponent {
  items = input<MenuItem[]>([]);
  readonly itemClick = output<MenuItem>();

  onItemClick(item: MenuItem): void {
    item.onClick?.();
    this.itemClick.emit(item);
  }
}
