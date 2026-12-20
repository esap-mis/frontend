import { Component, inject, signal, ElementRef, ViewChild } from '@angular/core';
import { MenuComponent, MenuItem } from '../menu/menu.component';
import { TokenStorageService } from '../../../core/services/token-storage.service';

@Component({
  selector: 'app-account-menu',
  standalone: true,
  imports: [MenuComponent],
  template: `
    <div class="account-wrapper" (click)="toggle($event)">
      <button
        #anchor
        class="account-button"
        type="button"
        aria-haspopup="true"
        [attr.aria-expanded]="open()"
        aria-label="Меню аккаунта"
      >
        <div class="account-avatar">{{ login?.charAt(0)?.toUpperCase() ?? '?' }}</div>
        <div class="account-meta">
          <span class="account-login">{{ login }}</span>
          <span class="account-role">{{ roleLabel() }}</span>
        </div>
      </button>
      @if (open()) {
        <div class="menu-backdrop" (click)="close()"></div>
        <div class="account-dropdown" role="menu">
          <div class="account-info">
            <div class="account-info-name">{{ login }}</div>
            <div class="account-info-role">{{ roleLabel() }}</div>
          </div>
          <div class="menu-divider" role="separator"></div>
          <app-menu [items]="menuItems()" />
        </div>
      }
    </div>
  `,
  styles: [
    `
      .account-wrapper {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        position: relative;
      }
      .account-button {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: #374151;
        font-size: 0.875rem;
        font-weight: 500;
        cursor: pointer;
        transition: background 0.2s;
        padding: 0.25rem 0.5rem;
      }
      .account-button:hover {
        background: #f3f4f6;
      }
      .account-avatar {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: #1f2937;
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.875rem;
        font-weight: 600;
        flex-shrink: 0;
      }
      .account-meta {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-width: 0;
      }
      .account-login {
        display: block;
        font-size: 0.875rem;
        font-weight: 500;
        color: #111827;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 140px;
      }
      .account-role {
        font-size: 0.7rem;
        color: #6b7280;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 140px;
      }
      .account-dropdown {
        position: absolute;
        top: calc(100% + 6px);
        right: 0;
        width: 260px;
        background: #ffffff;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
        z-index: 50;
        animation: fadeIn 0.15s ease-out forwards;
        overflow: hidden;
      }
      .account-info {
        padding: 0.75rem;
        border-bottom: 1px solid #f3f4f6;
        background: #f9fafb;
      }
      .account-info-name {
        font-size: 0.875rem;
        font-weight: 600;
        color: #111827;
      }
      .account-info-role {
        font-size: 0.75rem;
        color: #6b7280;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .menu-divider {
        height: 1px;
        background: #e5e7eb;
        margin: 0;
      }
      .menu-backdrop {
        position: fixed;
        inset: 0;
        z-index: 45;
      }
    `,
  ],
})
export class AccountMenuComponent {
  private tokenStorage = inject(TokenStorageService);
  @ViewChild('anchor', { read: ElementRef }) anchor?: ElementRef<HTMLElement>;
  readonly open = signal(false);

  readonly login = this.tokenStorage.getLogin();
  readonly roles = this.tokenStorage.getRoles();

  readonly menuItems = (): MenuItem[] => [
    { label: 'Мой аккаунт', onClick: () => this.onAccount() },
    { separator: true },
    { label: 'Настройки', onClick: () => this.onSettings() },
    { separator: true },
    { label: 'Выход', onClick: () => this.onLogout() },
  ];

  roleLabel(): string {
    const roleMap: Record<string, string> = {
      ROLE_ADMIN: 'Администратор',
      ROLE_DOCTOR: 'Врач',
      ROLE_CHIEF_DOCTOR: 'Зав. отделением',
      ROLE_PATIENT: 'Пациент',
    };
    const roles = this.roles;
    if (roles?.length) {
      return roleMap[roles[0]] ?? roles[0];
    }
    return 'Пользователь';
  }

  toggle(event: MouseEvent): void {
    event.stopPropagation();
    this.open.set(!this.open());
  }

  close(): void {
    this.open.set(false);
  }

  onAccount(): void {
    this.close();
  }

  onSettings(): void {
    this.close();
  }

  onLogout(): void {
    this.tokenStorage.signOut();
    this.close();
    window.location.reload();
  }
}
