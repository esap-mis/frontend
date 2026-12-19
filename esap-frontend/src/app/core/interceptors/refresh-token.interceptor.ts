import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Injectable()
export class RefreshTokenInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService, private router: Router) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((error) => {
        const status = (error as { status?: number })?.status;
        if (status === 401) {
          return this.handle401(req, next);
        }
        return throwError(() => error);
      })
    );
  }

  private handle401(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Если уже запрос на обновление токена или логин — не зацикливаемся
    if (req.url.includes('/auth/login') || req.url.includes('/auth/refresh')) {
      this.auth.logout();
      this.router.navigate(['/login']);
      return throwError(() => error401);
    }
    return this.auth.refreshToken().pipe(
      switchMap(() => next.handle(this.addAuthHeader(req))),
      catchError(() => {
        this.auth.logout();
        this.router.navigate(['/login']);
        return throwError(() => error401);
      })
    );
  }

  private addAuthHeader(req: HttpRequest<unknown>): HttpRequest<unknown> {
    const token = this.auth.getToken?.();
    if (!token) {
      return req;
    }
    return req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
  }
}

const error401 = { status: 401, message: 'Unauthorized' };
