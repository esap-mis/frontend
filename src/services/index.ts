import { api } from './api';
import type {
  Patient,
  PatientDTO,
  Doctor,
  DoctorDTO,
  Schedule,
  ScheduleDTO,
  Appointment,
  AppointmentDTO,
  MedicalCard,
  MedicalRecord,
  Page,
  PatientStatisticsByGenderDTO,
  PatientStatisticsByAgeDTO,
  AppointmentsCountByDayDTO,
} from '@/types';

const PATIENT = '/patient';
const DOCTOR = '/doctor';
const MEDICAL_CARD = '/medicalCard';
const SCHEDULE = '/schedule';

export const patientService = {
  getList: (page?: number) =>
    api.get<Page<Patient[]>>(PATIENT, { params: { page } }).then((r) => r.data),
  getLatest: () => api.get<Patient[]>(`${PATIENT}/latest`).then((r) => r.data),
  getCount: () => api.get<number>(`${PATIENT}/count`).then((r) => r.data),
  getStatisticsByGender: () =>
    api.get<PatientStatisticsByGenderDTO>(`${PATIENT}/statistics/by-gender`).then((r) => r.data),
  getStatisticsByAge: () =>
    api.get<PatientStatisticsByAgeDTO[]>(`${PATIENT}/statistics/by-age`).then((r) => r.data),
  search: (firstName: string, patronymic: string, lastName: string) =>
    api.get<Page<Patient[]>>(PATIENT, {
      params: { firstName, patronymic, lastName },
    }).then((r) => r.data),
  getById: (id: number) => api.get<Patient>(`${PATIENT}/${id}`).then((r) => r.data),
  create: (body: PatientDTO) => api.post<PatientDTO>(PATIENT, body).then((r) => r.data),
  update: (id: number, body: PatientDTO) =>
    api.post<PatientDTO>(`${PATIENT}/${id}/update`, body).then((r) => r.data),
};

export const doctorService = {
  getList: (page?: number) =>
    api.get<Page<Doctor[]>>(DOCTOR, { params: { page } }).then((r) => r.data),
  getCount: () => api.get<number>(`${DOCTOR}/count`).then((r) => r.data),
  getHome: () => api.get<Doctor>(`${DOCTOR}/home`).then((r) => r.data),
  getById: (id: number) => api.get<Doctor>(`${DOCTOR}/${id}`).then((r) => r.data),
  create: (body: DoctorDTO) => api.post<DoctorDTO>(DOCTOR, body).then((r) => r.data),
  update: (id: number, body: DoctorDTO) =>
    api.post<DoctorDTO>(`${DOCTOR}/${id}/update`, body).then((r) => r.data),
};

export const scheduleService = {
  getByDay: (date?: string) =>
    api.get<Schedule[]>(`${SCHEDULE}/day`, { params: date ? { date } : undefined }).then((r) => r.data),
  getById: (id: number) => api.get<Schedule>(`${SCHEDULE}/${id}`).then((r) => r.data),
  create: (body: ScheduleDTO) => api.post<AppointmentDTO>(SCHEDULE, body).then((r) => r.data),
  addAppointment: (id: number, body: AppointmentDTO) =>
    api.post<AppointmentDTO>(`${SCHEDULE}/${id}/appointment`, body).then((r) => r.data),
  getLatestAppointments: () =>
    api.get<Appointment[]>(`${SCHEDULE}/appointment/latest`).then((r) => r.data),
  getAppointmentsCountByDay: () =>
    api.get<AppointmentsCountByDayDTO[]>(`${SCHEDULE}/appointment/count-by-day`).then((r) => r.data),
};

export const medicalService = {
  getCard: (patientId: number) =>
    api.get<MedicalCard>(`${MEDICAL_CARD}/patient/${patientId}`).then((r) => r.data),
  saveRecord: (patientId: number, body: MedicalRecord) =>
    api.post<MedicalCard>(`${MEDICAL_CARD}/patient/${patientId}`, body).then((r) => r.data),
};

export const authService = {
  login: (credentials: { login: string; password: string }) =>
    api.post<{ jwt: string; login: string; roles: string[] }>('/auth/login', credentials).then((r) => r.data),
  resetPassword: (credentials: { login: string; password: string }) =>
    api.post('/auth/password/reset', credentials).then((r) => r.data),
  registerDoctor: (body: { firstName: string; lastName: string; patronymic: string; specialization: string; gender: number; email: string; phoneNumber: string; address: string }) =>
    api.post('/auth/registration/doctor', body).then((r) => r.data),
  registerClinic: (body: { clinic: any; doctor: any }) =>
    api.post('/auth/registration/clinic', body).then((r) => r.data),
  getRoles: () => api.get<string[]>('/auth/roles').then((r) => r.data),
};
