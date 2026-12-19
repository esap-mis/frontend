import { Routes } from '@angular/router';
import { authGuard, noAuthGuard, roleGuard, roleGuardMatch, authGuardMatch } from './core/guards/auth.guard';

export const routes: Routes = [
  // --- Auth (доступно без авторизации) ---
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.page').then((m) => m.LoginPage),
    canMatch: [noAuthGuard],
    title: 'Вход — ЕСАП',
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register.page').then((m) => m.RegisterPage),
    canMatch: [noAuthGuard],
    title: 'Регистрация — ЕСАП',
  },
  {
    path: 'password/reset',
    loadComponent: () =>
      import('./features/auth/reset-password/reset-password.page').then((m) => m.ResetPasswordPage),
    canMatch: [noAuthGuard],
    title: 'Сброс пароля — ЕСАП',
  },

  // --- Защищённые маршруты ---
  {
    path: '',
    canMatch: [authGuardMatch],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/home.page').then((m) => m.HomePage),
        title: 'Главная — ЕСАП',
      },
      {
        path: 'doctors',
        loadComponent: () =>
          import('./features/doctors/doctor-list/doctor-list.page').then((m) => m.DoctorListPage),
        canActivate: [roleGuard(['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'])],
        title: 'Врачи — ЕСАП',
      },
      {
        path: 'doctors/:id',
        loadComponent: () =>
          import('./features/doctors/doctor-detail/doctor-detail.page').then((m) => m.DoctorDetailPage),
        canActivate: [roleGuard(['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'])],
        title: 'Врач — ЕСАП',
      },
      {
        path: 'patients',
        loadComponent: () =>
          import('./features/patients/patient-list/patient-list.page').then((m) => m.PatientListPage),
        canActivate: [roleGuard(['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'])],
        title: 'Пациенты — ЕСАП',
      },
      {
        path: 'patients/new',
        loadComponent: () =>
          import('./features/patients/new-patient/new-patient.page').then((m) => m.NewPatientPage),
        canActivate: [roleGuard(['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'])],
        title: 'Новый пациент — ЕСАП',
      },
      {
        path: 'patients/:id',
        loadComponent: () =>
          import('./features/patients/patient-detail/patient-detail.page').then((m) => m.PatientDetailPage),
        canActivate: [roleGuard(['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'])],
        title: 'Пациент — ЕСАП',
      },
      {
        path: 'patients/:id/medical-card',
        loadComponent: () =>
          import('./features/medical-card/medical-card.page').then((m) => m.MedicalCardPage),
        canActivate: [roleGuard(['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR', 'ROLE_PATIENT'])],
        title: 'Медкарта — ЕСАП',
      },
      {
        path: 'patients/:id/medical-record/add',
        loadComponent: () =>
          import('./features/medical-card/add-medical-record.page').then((m) => m.AddMedicalRecordPage),
        canActivate: [roleGuard(['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'])],
        title: 'Запись в медкарту — ЕСАП',
      },
      {
        path: 'schedule',
        loadComponent: () =>
          import('./features/schedule/schedule.page').then((m) => m.SchedulePage),
        canActivate: [roleGuard(['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'])],
        title: 'Расписание — ЕСАП',
      },
      {
        path: 'queue',
        loadComponent: () =>
          import('./features/appointments/queue/queue.page').then((m) => m.QueuePage),
        canActivate: [roleGuard(['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'])],
        title: 'Журнал приемов — ЕСАП',
      },
      {
        path: 'appointments/book',
        loadComponent: () =>
          import('./features/appointments/book-appointment.page').then((m) => m.BookAppointmentPage),
        canActivate: [roleGuard(['ROLE_ADMIN', 'ROLE_DOCTOR', 'ROLE_CHIEF_DOCTOR'])],
        title: 'Запись на прием — ЕСАП',
      },
      {
        path: 'admin',
        loadComponent: () =>
          import('./features/admin/admin.page').then((m) => m.AdminPage),
        canActivate: [roleGuard(['ROLE_ADMIN'])],
        title: 'Администрирование — ЕСАП',
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./features/notifications/notifications.page').then((m) => m.NotificationsPage),
        title: 'Уведомления — ЕСАП',
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];
