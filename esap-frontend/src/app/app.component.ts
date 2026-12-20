import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { TopbarComponent } from './shared/components/topbar/topbar.component';
import { ToastContainerComponent } from './shared/components/toast/toast-container.component';
import { SpinnerComponent } from './shared/components/spinner/spinner.component';
import { LoadingService } from './core/services/loading.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, TopbarComponent, ToastContainerComponent, SpinnerComponent],
  template: `
    <app-sidebar />
    <app-topbar />
    <main class="page-content">
      <router-outlet />
    </main>
    <app-toast-container />
    <app-spinner [loading]="loading.isLoading()" message="Выполнение операции..." />
  `,
  styles: [
    `
      :host {
        display: block;
        min-height: 100vh;
        background: #f3f4f6;
      }
      .page-content {
        margin-left: 250px;
        padding-top: 60px;
        min-height: calc(100vh - 60px);
      }
      @media (max-width: 992px) {
        app-sidebar {
          display: none;
        }
        .topbar {
          left: 0 !important;
        }
        .page-content {
          margin-left: 0;
        }
      }
    `,
  ],
})
export class AppComponent {
  readonly loading = inject(LoadingService);
  protected readonly title = 'ЕСАП';
}
