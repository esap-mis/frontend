import { Component, inject, signal, ElementRef, ViewChild, ComponentRef } from '@angular/core';
import { Overlay } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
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
        <svg class="account-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 12a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      </button>
      @if (open()) {
        <div class="menu-backdrop" (click)="close()"></div>
      }
    </div>
  `,
  styles: [
    `
      .account-wrapper {
        display: flex;
        align-items: center;
        position: relative;
      }
      .account-button {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border: none;
        border-radius: 50%;
        background: #1f2937;
        color: #ffffff;
        cursor: pointer;
        transition: background 0.2s;
      }
      .account-button:hover {
        background: #374151;
      }
      .account-icon {
        width: 1.25rem;
        height: 1.25rem;
        color: #ffffff;
      }
      .menu-backdrop {
        position: fixed;
        inset: 0;
        z-index: 40;
      }
    `,
  ],
})
export class AccountMenuComponent {
  private overlay = inject(Overlay);
  private tokenStorage = inject(TokenStorageService);
  @ViewChild('anchor', { read: ElementRef }) anchor?: ElementRef<HTMLElement>;
  readonly open = signal(false);

  roles = this.tokenStorage.getRoles();
  login = this.tokenStorage.getLogin();

  items = [
    { label: 'Мой аккаунт', onClick: () => this.onAccount() },
    { separator: true },
    { label: 'Настройки', onClick: () => this.onSettings() },
    { separator: true },
    { label: 'Выход', onClick: () => this.onLogout() },
  ];

  toggle(event: MouseEvent): void {
    event.stopPropagation();
    if (this.open()) {
      this.close();
    } else {
      this.openMenu();
    }
  }

  private openMenu(): void {
    const anchorEl = this.anchor?.nativeElement;
    if (!anchorEl) {
      return;
    }

    const strategy = this.overlay.position().flexibleConnectedTo(anchorEl).withPositions([
      {
        originX: 'end',
        originY: 'bottom',
        overlayX: 'end',
        overlayY: 'top',
        offsetX: 0,
        offsetY: 4,
      },
      {
        originX: 'end',
        originY: 'top',
        overlayX: 'end',
        overlayY: 'bottom',
        offsetX: 0,
        offsetY: -4,
      },
    ]);

    const overlayRef = this.overlay.create({
      positionStrategy: strategy,
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      width: 220,
    });

    const portal = new ComponentPortal(MenuComponent);
    const ref = overlayRef.attach(portal) as ComponentRef<MenuComponent>;

    ref.instance.items = this.items.map((item) => {
      if (item.separator) {
        return { separator: true } as MenuItem;
      }
      return {
        ...item,
        onClick: () => {
          item.onClick?.();
          overlayRef.dispose();
          this.open.set(false);
        },
      };
    });

    overlayRef.backdropClick().subscribe(() => {
      overlayRef.dispose();
      this.open.set(false);
    });

    overlayRef.detachments().subscribe(() => {
      this.open.set(false);
    });

    this.open.set(true);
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
