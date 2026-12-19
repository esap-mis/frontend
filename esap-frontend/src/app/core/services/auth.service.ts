import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { TokenStorageService } from './token-storage.service';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { AuthInfo, InfoLogin, TokenPayload } from '../models/auth.models';
import { ClinicRegistrationDTO, DoctorRegistrationDTO } from '../models/doctor.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = inject(ApiService);
  private tokenStorage = inject(TokenStorageService);

  private readonly AUTH_URL = '/api/auth';
  private currentUserSubject = new BehaviorSubject<TokenPayload | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    this.restoreSession();
  }

  private restoreSession(): void {
    const token = this.tokenStorage.getToken();
    const login = this.tokenStorage.getLogin();
    const roles = this.tokenStorage.getRoles();
    if (token && login) {
      this.currentUserSubject.next({ token, login, roles });
    }
  }

  attemptAuth(credentials: InfoLogin): Observable<AuthInfo> {
    return this.api.post<AuthInfo>(`${this.AUTH_URL}/login`, credentials).pipe(
      tap((res) => {
        this.tokenStorage.saveToken(res.jwt);
        this.tokenStorage.saveLogin(credentials.login);
        this.tokenStorage.saveRoles(res.roles);
        this.currentUserSubject.next({
          token: res.jwt,
          login: credentials.login,
          roles: typeof res.roles === 'string' ? [res.roles] : res.roles,
        });
      })
    );
  }

  resetPassword(credentials: InfoLogin): Observable<InfoLogin> {
    return this.api.post<InfoLogin>(`${this.AUTH_URL}/password/reset`, credentials);
  }

  registrationDoctor(dto: DoctorRegistrationDTO): Observable<{ login: string; password: string }> {
    return this.api.post(`${this.AUTH_URL}/registration/doctor`, dto);
  }

  registrationClinic(dto: ClinicRegistrationDTO): Observable<{ login: string; password: string }> {
    return this.api.post(`${this.AUTH_URL}/registration/clinic`, dto);
  }

  getAllRoles(): Observable<string[]> {
    return this.api.get<string[]>(`${this.AUTH_URL}/roles`);
  }

  logout(): void {
    this.tokenStorage.signOut();
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return this.tokenStorage.getToken();
  }

  refreshToken(): Observable<void> {
    // Бэкенд не предоставляет отдельный эндпоинт обновления токена.
    // Токен обновляется при повторном логине. Возвращаем completed,
    // чтобы интерфейс RefreshTokenInterceptor мог повторить запрос с текущим токеном.
    return new Observable<void>((subscriber) => subscriber.complete());
  }

  getCurrentUser(): TokenPayload | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.tokenStorage.isAuthenticated();
  }
}
