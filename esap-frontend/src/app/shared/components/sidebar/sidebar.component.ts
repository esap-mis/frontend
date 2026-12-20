import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TokenStorageService } from '../../../core/services/token-storage.service';

export interface NavItem {
  label: string;
  route: string;
  icon: string;
  roles?: string[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar">
      <div class="sidebar-brand">ЕСАП</div>
      <nav class="sidebar-nav">
        <h3 class="sidebar-section">Навигация</h3>
        @for (item of navItems(); track item.route) {
          <a
            [routerLink]="item.route"
            routerLinkActive="active"
            class="nav-item"
            [class.hidden]="!hasAccess(item)"
          >
            <span class="nav-icon">{{ item.icon }}</span>
            <span class="nav-label">{{ item.label }}</span>
          </a>
        }
      </nav>
    </aside>
  `,
  styles: [
    `
      .sidebar {
        width: 250px;
        height: 100vh;
        background: #1e293b;
        color: #e2e8f0;
        display: flex;
        flex-direction: column;
        position: fixed;
        inset: 0;
        z-index: 20;
        overflow-y: auto;
      }
      .sidebar-brand {
        padding: 1.25rem 1.5rem;
        font-size: 1.25rem;
        font-weight: 700;
        color: #ffffff;
        border-bottom: 1px solid #334155;
      }
      .sidebar-nav {
        padding: 1rem;
        flex: 1;
        overflow-y: auto;
      }
      .sidebar-section {
        font-size: 0.7rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #94a3b8;
        margin: 0 0 0.75rem 0;
        padding-left: 0.5rem;
      }
      .nav-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.625rem 0.75rem;
        border-radius: 10px;
        color: #cbd5e1;
        text-decoration: none;
        font-size: 0.875rem;
        font-weight: 500;
        transition: all 0.2s;
        cursor: pointer;
      }
      .nav-item.hidden {
        display: none;
      }
      .nav-item:hover,
      .nav-item.active {
        background: #eff6ff;
        color: #2563eb;
      }
      .nav-icon {
        width: 1.25rem;
        text-align: center;
      }
    `,
  ],
})
export class SidebarComponent {
  private tokenStorage = inject(TokenStorageService);

  readonly navItems = (): NavItem[] => {
    const roles = this.tokenStorage.getRoles();
    const all: NavItem[] = [
      { label: 'Главная', route: '/', icon: '🏠', roles: [] },
      { label: 'Врачи', route: '/doctors', icon: '👨‍⚕️', roles: ['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'] },
      { label: 'Пациенты', route: '/patients', icon: '👥', roles: ['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'] },
      { label: 'Моя карта', route: '/medical-card/me', icon: '📋', roles: ['ROLE_PATIENT'] },
      { label: 'Журнал приемов', route: '/queue', icon: '📅', roles: ['ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'] },
      { label: 'Администрирование', route: '/admin', icon: '⚙️', roles: ['ROLE_ADMIN'] },
    ];
    return all.filter((item) => (item.roles ?? []).length === 0 || (item.roles ?? []).some((r) => roles.includes(r)));
  };

  hasAccess(item: NavItem): boolean {
    if (!item.roles || item.roles.length === 0) {
      return true;
    }
    const roles = this.tokenStorage.getRoles();
    return item.roles.some((r) => roles.includes(r));
  }
}
