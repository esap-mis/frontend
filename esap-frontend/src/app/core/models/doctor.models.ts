import type { ClinicDTO } from './clinic.models';
import type { Schedule } from './schedule.models';

export interface Doctor {
  id: number;
  firstName: string;
  lastName: string;
  patronymic: string;
  specialization: string;
  clinic: ClinicDTO;
  schedules: Schedule[];
  gender: number;
}

export interface DoctorDTO {
  firstName: string;
  lastName: string;
  patronymic: string;
  gender: number;
  specialization: string;
}

export interface DoctorRegistrationDTO {
  firstName: string;
  lastName: string;
  patronymic: string;
  gender: number;
  role: string;
  specialization: string;
}

export interface ClinicRegistrationDTO {
  clinic: ClinicDTO;
  doctor: DoctorRegistrationDTO;
}

export interface RoleInfo {
  name: string;
}
