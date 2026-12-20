import { Component, inject, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Doctor } from '../../../core/models/doctor.models';
import { DoctorService } from '../../../core/services/doctor.service';
import { AuthService } from '../../../core/services/auth.service';
import { AccountMenuComponent } from '../account-menu/account-menu.component';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RouterLink, AccountMenuComponent, NgIf],
  template: `
    <header class="topbar">
      <div class="topbar-inner">
        <div class="topbar-brand">
          <a routerLink="/" class="brand-link">ЕСАП</a>
        </div>
        <div class="topbar-spacer"></div>
        <div class="topbar-doctor" *ngIf="doctor()">
          <span class="doctor-name">{{ doctor()?.lastName }} {{ doctor()?.firstName }}</span>
          <span class="doctor-spec">{{ doctor()?.specialization }}</span>
        </div>
        <div class="topbar-user" *ngIf="!doctor() && currentUser()">
          <span class="user-role">{{ roleLabel() }}</span>
        </div>
        <app-account-menu class="topbar-account" />
      </div>
    </header>
  `,
  styles: [
    `
      .topbar {
        position: fixed;
        top: 0;
        left: 250px;
        right: 0;
        height: 60px;
        background: #ffffff;
        border-bottom: 1px solid #e2e8f0;
        z-index: 15;
        box-shadow: var(--shadow-sm);
      }
      .topbar-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 100%;
        padding: 0 1.5rem;
      }
      .brand-link {
        font-size: 1.25rem;
        font-weight: 700;
        color: #2563eb;
        text-decoration: none;
        font-family: var(--font-heading);
        letter-spacing: -0.025em;
      }
      .topbar-spacer {
        flex: 1;
        max-width: 400px;
      }
      .topbar-doctor {
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin-right: 1rem;
        font-size: 0.875rem;
      }
      .doctor-name {
        color: #0f172a;
        font-weight: 600;
      }
      .doctor-spec {
        color: #64748b;
        font-size: 0.75rem;
      }
      .topbar-user {
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin-right: 1rem;
        font-size: 0.875rem;
      }
      .user-role {
        color: #0f172a;
        font-weight: 600;
      }
      .topbar-account {
        margin-left: auto;
      }
    `,
  ],
})
export class TopbarComponent {
  private doctorService = inject(DoctorService);
  private auth = inject(AuthService);
  readonly doctor = signal<Doctor | null>(null);
  readonly currentUser = signal<any | null>(null);

  constructor() {
    this.doctorService.getHomeDoctor().subscribe({
      next: (d) => this.doctor.set(d),
      error: () => this.doctor.set(null),
    });
    const user = this.auth.getCurrentUser();
    if (user) {
      this.currentUser.set(user);
    }
  }

  roleLabel(): string {
    const roles = this.currentUser()?.roles ?? [];
    const roleMap: Record<string, string> = {
      ROLE_ADMIN: 'Администратор',
      ROLE_DOCTOR: 'Врач',
      ROLE_CHIEF_DOCTOR: 'Зав. отделением',
      ROLE_PATIENT: 'Пациент',
    };
    if (roles?.length) {
      return roleMap[roles[0]] ?? roles[0];
    }
    return 'Пользователь';
  }
}
