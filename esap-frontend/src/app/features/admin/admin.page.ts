import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Администрирование</h1>
      </div>
      <div class="empty">Раздел администрирования (заглушка под существующий функционал).</div>
    </div>
  `,
  styles: [
    `
      .page { padding: 1.5rem; max-width: 900px; margin: 0 auto; }
      .page-header h1 { font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0; }
      .empty { color: #6b7280; padding: 2rem; text-align: center; }
    `,
  ],
})
export class AdminPage {}
