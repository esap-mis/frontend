import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { NotificationService } from '../services/notification.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private notification: NotificationService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      tap({
        next: (event) => {
          if (event instanceof HttpResponse) {
            const httpResponse = event as HttpResponse<unknown>;
            if (httpResponse.ok && httpResponse.status === 200) {
              const msg = (httpResponse.body as any)?.message;
              if (msg) {
                this.notification.success(String(msg));
              }
            }
          }
        },
        error: (error) => {
          const message = this.extractMessage(error);
          this.notification.error(message);
        },
      })
    );
  }

  private extractMessage(error: unknown): string {
    const err = error as { status?: number; message?: string; error?: any };
    if (err?.status === 0) {
      return 'Не удается подключиться к серверу. Проверьте подключение к интернету.';
    }
    if (err?.message) {
      return String(err.message);
    }
    if (err?.error?.message) {
      return String(err.error.message);
    }
    if (typeof err?.error === 'string') {
      return err.error;
    }
    return 'Произошла ошибка при выполнении запроса.';
  }
}
