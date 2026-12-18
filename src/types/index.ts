export interface Patient {
  id: number;
  firstName: string;
  patronymic: string;
  lastName: string;
  birthDate: string;
  gender: number;
  address: string;
  phoneNumber: string;
  email: string;
}

export interface PatientDTO {
  firstName: string;
  lastName: string;
  patronymic: string;
  birthDate: string;
  gender: number;
  email: string;
  phoneNumber: string;
  address: string;
}

export interface Doctor {
  id: number;
  firstName: string;
  patronymic: string;
  lastName: string;
  specialization: string;
  clinic: ClinicDTO;
  schedules: Schedule[];
  gender: number;
}

export interface DoctorDTO {
  firstName: string;
  lastName: string;
  patronymic: string;
  specialization: string;
  clinicId: number;
  gender: number;
}

export interface ClinicDTO {
  id: number;
  name: string;
  address: string;
  phone: string;
}

export interface Schedule {
  id: number;
  doctor: Doctor;
  date: string;
  startDoctorAppointment: string;
  endDoctorAppointment: string;
  appointments: Appointment[];
}

export interface ScheduleDTO {
  doctorId: number;
  date: string;
  startDoctorAppointment: string;
  endDoctorAppointment: string;
}

export interface Appointment {
  id: number;
  patient: Patient;
  date: string;
  startAppointments: string;
  endAppointments: string;
}

export interface AppointmentDTO {
  patientId: number;
  date: string;
  startAppointments: string;
  endAppointments: string;
}

export interface MedicalCard {
  id: number;
  medicalRecord: MedicalRecord[];
  patient: Patient;
}

export interface MedicalRecord {
  id: number;
  record: string;
  fioAndSpecializationDoctor: string;
  date: string;
  analyzes: Analysis[];
}

export interface Analysis {
  id: number;
  name: string;
  result: string;
  date: string;
}

export interface AuthInfo {
  jwt: string;
  login: string;
  roles: string[];
}

export interface InfoLogin {
  login: string;
  password: string;
}

export interface Page<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
}

export interface PatientStatisticsByGenderDTO {
  male: number;
  female: number;
}

export interface PatientStatisticsByAgeDTO {
  ageGroup: string;
  count: number;
}

export interface AppointmentsCountByDayDTO {
  date: string;
  count: number;
}

export type Gender = 1 | 2;
export const GENDER_LABELS: Record<number, string> = {
  1: 'Мужской',
  2: 'Женский',
};

export interface DoctorRegistrationDTO {
  firstName: string;
  lastName: string;
  patronymic: string;
  specialization: string;
  gender: number;
  email: string;
  phoneNumber: string;
  address: string;
}

export interface ClinicRegistrationDTO {
  clinic: ClinicDTO;
  doctor: DoctorRegistrationDTO;
}
