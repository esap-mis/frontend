/// <reference types="vite/client" />

export const API_BASE_URL = import.meta.env.VITE_API_URL ?? '/api';

export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  RESET_PASSWORD: '/password/reset',
  HOME: '/',
  PATIENTS: '/patients',
  PATIENT_NEW: '/patient/new',
  PATIENT_DETAIL: (id: number | string) => `/patient/${id}`,
  PATIENT_CARD: (id: number | string) => `/medicalCard/${id}`,
  EDIT_RECORD: (id: number | string) => `/editingMedicalCard/${id}`,
  DOCTORS: '/doctors',
  DOCTOR_DETAIL: (id: number | string) => `/doctor/${id}`,
  QUEUE: '/queue/:scheduleId',
} as const;
