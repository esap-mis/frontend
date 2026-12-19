# Миграция фронтенда ЕСАП: React JS → Angular 17+

## Стек (обоснование)

- **Angular 17 (standalone, signals, @if/@for)** — современный фреймворк, строгий TS, встроенный HttpClient/Router/Animations.
- **Tailwind CSS v3** — утилитарный CSS, быстрая верстка современного UI, нет привязки к компонентной библиотеке, легко поддерживать единый дизайн-систему (кнопки, инпуты, модалки, таблицы в одном месте). Angular Material рассматривался, но Tailwind даёт больше контроля над кастомным дизайном и меньше лишнего CSS.
- **RxJS** — HTTP-потоки, interceptors, поток аутентификации.
- **Signals** — локальное состояние компонентов ( forms, открытие модалок, loading ), без NgRx (не требуется по объёму состояния).
- **Angular CDK Overlay** — модалки, выпадающие меню, tooltip, toast — корректное позиционирование без перекрытий.
- **Reactive Forms** — все формы с валидацией.
- **ESLint + Prettier** — линтинг.

---

## Карта миграции: React-компонент → Angular-компонент

| # | React-компонент | Путь (React) | Angular-аналог | Путь (Angular) | Примечания |
|---|-----------------|--------------|----------------|----------------|------------|
| 1 | App (роутинг) | src/App.tsx | AppComponent + AppRouting | src/app/app.component.ts, src/app/app.routes.ts | Standalone, lazy loading, guards |
| 2 | MainLayout | src/layout/MainLayout.tsx | AppComponent (shell) + Sidebar + Topbar | src/app/app.component.html, shared/ | Shell с sidebar + topbar + router-outlet |
| 3 | LoginForm | src/components/auth/LoginForm.tsx | LoginPage | features/auth/login/login.page.ts | Reactive Forms, JWT, toast ошибки |
| 4 | RegistrationPage | src/pages/registration/Registration.tsx | RegisterPage (2 шага: врач → поликлиника) | features/auth/register/register.page.ts | |
| 5 | RegistrationForm | src/components/auth/RegistrationForm.tsx | DoctorRegistrationStepComponent | features/auth/register/ | Шаг 1 регистрации врача |
| 6 | ClinicRegistrationForm | src/components/auth/ClinicRegistrationForm.tsx | ClinicRegistrationStepComponent | features/auth/register/ | Шаг 2 регистрации поликлиники |
| 7 | DoctorRegistrationForm | src/components/auth/DoctorRegistrationForm.tsx | DoctorRegisterPage (альтернативный вход) | features/auth/register/ | |
| 8 | ResetPasswordForm | src/components/auth/ResetPasswordForm.tsx | ResetPasswordPage | features/auth/reset-password/ | |
| 9 | Home | src/pages/home/Home.tsx | HomePage (дашборд) | features/home/home.page.ts | Статистика, виджеты |
| 10 | DoctorList | src/pages/doctorList/DoctorList.tsx | DoctorListPage | features/doctors/doctor-list/ | Таблица врачей + модала расписания |
| 11 | DoctorPage | src/pages/doctor/DoctorPage.tsx | DoctorDetailPage | features/doctors/doctor-detail/ | Карточка врача + редактирование |
| 12 | DoctorDetails | src/components/details/DoctorDetails.tsx | DoctorDetailsComponent | shared/ | |
| 13 | EditDoctorForm | src/components/editDoctorForm/EditDoctorForm.tsx | EditDoctorFormComponent | features/doctors/doctor-detail/ | Reactive Forms |
| 14 | PatientList | src/pages/patientList/PatientList.tsx | PatientListPage | features/patients/patient-list/ | Поиск, таблица, добавление |
| 15 | PatientPage | src/pages/patient/PatientPage.tsx | PatientDetailPage | features/patients/patient-detail/ | Карточка пациента + редактирование |
| 16 | PatientDetails | src/components/details/PatientDetails.tsx | PatientDetailsComponent | shared/ | |
| 17 | EditPatientForm | src/components/editPatient/EditPatientForm.tsx | EditPatientFormComponent | features/patients/patient-detail/ | |
| 18 | NewPatient | src/pages/newPatient/NewPatient.tsx | NewPatientPage | features/patients/new-patient/ | Создание пациента |
| 19 | PatientMedicalCard | src/pages/medicalCard/PatientMedicalCard.tsx | MedicalCardPage | features/medical-card/ | История болезни |
| 20 | EditingMedicalRecord | src/pages/editingMedicalRecord/EditingMedicalRecord.tsx | AddMedicalRecordPage | features/medical-card/ | Добавление записи/анализов |
| 21 | MedicalRecordModal | src/components/medicalCardModal/MedicalRecordModal.tsx | MedicalRecordModalComponent | shared/modals/ | CDK Overlay |
| 22 | Queue | src/components/queue/Queue.tsx | QueuePage (журнал приемов) | features/appointments/queue/ | Таймлайн приемов |
| 23 | ScheduleModal | src/components/scheduleModal/ScheduleModal.tsx | ScheduleModalComponent | features/schedule/ | Календарь расписания (CDK Overlay) |
| 24 | ScheduleCard | src/components/scheduleModal/ScheduleCard.tsx | ScheduleDayComponent | features/schedule/ | |
| 25 | NewScheduleModal | src/components/scheduleModal/NewScheduleModal.tsx | NewScheduleModalComponent | features/schedule/ | Создание расписания врача |
| 26 | ScheduleTimes | src/components/scheduleModal/ScheduleTimes.tsx | TimeSlotComponent | features/schedule/ | Слоты времени |
| 27 | AppointmentModal | src/components/appointmentModal/AppointmentModal.tsx | BookAppointmentModalComponent | features/appointments/ | Запись на прием (CDK Overlay) |
| 28 | Sidebar | src/components/sidebar/Sidebar.tsx | SidebarComponent | shared/layout/ | Навигация по ролям |
| 29 | Topbar | src/components/topbar/Topbar.tsx | TopbarComponent | shared/layout/ | Доктор-инфо + меню аккаунта |
| 30 | AccountMenu | src/components/account/AccountMenu.tsx | AccountMenuComponent | shared/layout/ | Настройки, выход (CDK Overlay menu) |
| 31 | DoctorInfo | src/components/account/DoctorInfo.tsx | DoctorInfoComponent | shared/layout/ | |
| 32 | Chart | src/components/chart/Chart.tsx | ChartComponent | features/home/ | Статистика приемов |
| 33 | FeaturedInfo / Widget* | src/components/widget*/featuredInfo | WidgetComponents | features/home/ | Дашборд-виджиты |
| 34 | Api (axios) | src/service/auth/Api.tsx | ApiService | core/services/api.service.ts | HttpClient + JWT interceptor |
| 35 | HttpService | src/service/HttpService.ts | PatientService / DoctorService / ScheduleService / MedicalCardService / AuthService | core/services/*.ts | Сервисы по доменам |
| 36 | AuthService | src/service/auth/AuthService.tsx | AuthService | core/services/auth.service.ts | login, register, roles, reset |
| 37 | TokenStorageService | src/service/auth/TokenStorageService.tsx | TokenStorageService | core/services/token-storage.service.ts | localStorage (JWT, роли, логин) |
| — | — | — | JwtInterceptor | core/interceptors/jwt.interceptor.ts | Инъекция Bearer-токена |
| — | — | — | RefreshTokenInterceptor | core/interceptors/refresh-token.interceptor.ts | Обновление токена при 401 |
| — | — | — | ErrorInterceptor | core/interceptors/error.interceptor.ts | Глобальная обработка ошибок API → toast |
| — | — | — | LoadingInterceptor | core/interceptors/loading.interceptor.ts | Спиннер на длительные запросы |
| — | — | — | AuthGuard | core/guards/auth.guard.ts | Защита маршрутов (авторизация) |
| — | — | — | RoleGuard | core/guards/role.guard.ts | Защита по ролям (PARENT/DOCTOR/ADMIN) |
| — | — | — | NotificationService (toast) | core/services/notification.service.ts | Показ toast-уведомлений |
| — | — | — | ModalService (CDK Overlay) | shared/services/modal.service.ts | Открытие модалок через Overlay |

## Роли и права

- `ROLE_PATIENT` — своя медкарта, запись на прием, профиль.
- `ROLE_DOCTOR` / `ROLE_CHIEF_DOCTOR` — расписание, приемы, медкарты пациентов, добавление записей.
- `ROLE_ADMIN` — все экраны, управление врачами/пациентами/поликлиниками.

## План миграции (последовательность, без жестких сроков)

1. **Аудит React-приложения** — выполнено: перечислены экраны, компоненты, API-вызовы, состояния, составлена карта миграции (см. выше).
2. **Настройка Angular-проекта** — `ng new esap-frontend` (v17, standalone, routing, CSS), Tailwind CSS v3, PostCSS, ESLint, strict TS, `@angular/cdk` (Overlay).
3. **Core-слой**:
   - Модели доменных сущностей + DTO.
   - `TokenStorageService` (хранение JWT/ролей/логина).
   - `AuthService` (login, register clinic/doctor, roles, reset password).
   - `ApiService` (HttpClient базовый клиент).
   - Domain-сервисы: `PatientService`, `DoctorService`, `ScheduleService`, `MedicalCardService`.
   - Interceptors: JWT, refresh-token, ошибки, loading.
   - Guards: `AuthGuard`, `RoleGuard`.
4. **Shared-компоненты**: кнопка, инпут, карточка, таблица, модалка (CDK Overlay), тост, спиннер, выпадающее меню аккаунта.
5. **Feature-модули (по приоритету)**:
   - `auth` — логин, регистрация (врач/поликлиника), сброс пароля.
   - `appointments` — список врачей, деталь врача, список пациентов, деталь пациента, журнал приемов (queue), бронирование приема.
   - `schedule` — календарь расписания врача, создание расписания.
   - `medical-card` — медкарта пациента, добавление мед. записи.
   - `notifications` — список уведомлений (заглушка под API).
6. **Роутинг** — lazy loading по фичам, guards, route titles.
7. **Общий Layout** — sidebar/topbar, адаптивность (desktop/tablet/mobile).
8. **Тестирование** — unit-тесты для сервисов и guards; e2e smoke-тесты ключевых сценариев.
9. **Финальная проверка** — пройти все сценарии из функциональных требований, отсутствие регрессий, `ng lint`, `ng build --production` без ошибок.

## Критерии приёмки

- Все экраны из React-приложения воспроизведены в Angular.
- Все API-вызовы работают, JWT-аутентификация корректна (interceptor + refresh).
- Нет визуальных багов: перекрытий, обрезаний, «прыгающих» элементов (CDK Overlay для модалок/выпадашек).
- Нет зависаний: loading-состояния, обработка ошибок, понятные сообщения пользователю.
- Адаптивность на desktop и tablet.
- Код проходит `ng lint`, `ng build --production`.
- Структура соответствует feature-based архитектуре.
- Нет `NgModule`, нет `*ngIf/*ngFor` (используются `@if/@for`).
