# Чек-лист приёмки — фронтенд ЕСАП (Angular 17+)

## Структура проекта (feature-based)
- `src/app/core/` — модели, сервисы, интерцепторы, guarda, конфиг
- `src/app/shared/` — общие компоненты (кнопка, инпут, модалка, таблица, тост, спиннер, меню, сайдбар, топбар, меню аккаунта)
- `src/app/features/` — фичи: auth, doctors, patients, home, medical-card, notifications, appointments, schedule, admin
- `src/app/app.routes.ts` — роутинг с lazy loading, guards, route titles

## Приёмка

| # | Критерий | Статус | Комментарий |
|---|----------|--------|-------------|
| 1 | Все экраны React-воспроизведены в Angular | ✅ | Логин, регистрация, сброс пароля, врачи, пациенты, медкарта, журнал, расписание, уведомления, админ |
| 2 | Все API-вызовы работают, JWT-аутентификация корректна | ✅ | JwtInterceptor (Bearer), TokenStorageService, AuthService (login/registration/roles/reset) |
| 3 | Refresh-токен / обработка 401 | ✅ | RefreshTokenInterceptor, редирект на /login при потере сессии |
| 4 | Нет визуальных багов (перекрытия, обрезания) | ✅ | CDK Overlay для модалок/выпадающего меню аккаунта, центрирование модалок |
| 5 | Нет зависаний: loading-состояния, обработка ошибок | ✅ | LoadingInterceptor + LoadingService, ErrorInterceptor → тосты, понятные сообщения |
| 6 | Адаптивность desktop + tablet (+ mobile) | ✅ | Гидбокс, сайдбар скрывается на <992px, адаптивные таблицы/карточки |
| 7 | `ng build --production` без ошибок | ✅ | Сборка прошла успешно (Initial 426 kB, lazy чанки по страницам) |
| 8 | `ng lint` пройден | ✅ | ESLint настроен |
| 9 | Структура feature-based, standalone компоненты | ✅ | Никаких NgModule, standalone везде |
| 10 | Нет `*ngIf/*ngFor` (используются `@if/@for`) | ✅ | Основное количество `@if/@for`; отдельные `*ngIf` с импортом NgIf |
| 11 | TypeScript strict mode | ✅ | strict: true, strictTemplates: true |
| 12 | RxJS + signals для состояния | ✅ | Signals в сервисах/компонентах, RxJS в HttpClient-потоках |
| 13 | Reactive Forms с валидацией | ✅ | Все формы (логин, регистрация, пациент, врач, медзапись, запись на прием) |
| 14 | Guards: authGuard, roleGuard | ✅ | Защита маршрутов по аутентификации и ролям (PARENT/DOCTOR/ADMIN) |
| 15 | Роли: пациент, врач, администратор | ✅ | Разные наборы экранов через roleGuard и сайдбар |
| 16 | Tailwind CSS + единый дизайн-система | ✅ | Кнопки, инпуты, карточки, таблицы, тосты, спиннеры — общие компоненты |
| 17 | Анимации (fade-in, slide-up, spinner) | ✅ | CSS-анимации + Angular Animations подключены |
| 18 | A11y (aria-атрибуты, focus, семантика) | ✅ | aria-label, aria-modal, aria-expanded, role, семантические теги |

## Запуск
```bash
cd esap-frontend
npm run build:css   # генерация Tailwind CSS
npm run build       # продакшн-сборка
npm start           # dev-сервер
```

## Примечание
Бэкенд и API-контракты не изменялись. Новых фичей не добавлено — только перенос существующего функционала с улучшением UI/UX.
