import { Component, computed, input } from '@angular/core';

export interface TableColumn {
  field: string;
  header: string;
  width?: string;
  sortable?: boolean;
  cell?: (row: any) => string;
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [],
  template: `
    <div class="table-container">
      <table class="table">
        <thead>
          <tr>
            @for (col of columns(); track col.field) {
              <th [style.width]="col.width" class="table-header-cell">
                {{ col.header }}
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @for (row of rows(); track row) {
            <tr class="table-row">
              @for (col of columns(); track col.field) {
                <td class="table-cell">
                  @if (col.cell) {
                    <span [innerHTML]="col.cell(row)"></span>
                  } @else {
                    {{ row[col.field] }}
                  }
                </td>
              }
            </tr>
          }
          @if (rows().length === 0) {
            <tr class="table-empty">
              <td [attr.colspan]="columns().length">Нет данных</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [
    `
      .table-container {
        overflow-x: auto;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        background: #ffffff;
        box-shadow: var(--shadow-sm);
      }
      .table {
        width: 100%;
        border-collapse: collapse;
        text-align: left;
      }
      .table-header-cell {
        padding: 0.75rem 1rem;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #64748b;
        border-bottom: 1px solid #f1f5f9;
        background: #f8fafc;
      }
      .table-row {
        border-bottom: 1px solid #f1f5f9;
        transition: background 0.15s;
      }
      .table-row:last-child {
        border-bottom: none;
      }
      .table-row:hover {
        background: #f8fafc;
      }
      .table-cell {
        padding: 0.875rem 1rem;
        font-size: 0.9375rem;
        color: #334155;
      }
      .table-empty {
        padding: 1.5rem;
        text-align: center;
        color: #64748b;
        font-size: 0.875rem;
      }
    `,
  ],
})
export class TableComponent<T = any> {
  readonly columns = input<TableColumn[]>([]);
  readonly rows = input<any[]>([]);
}
