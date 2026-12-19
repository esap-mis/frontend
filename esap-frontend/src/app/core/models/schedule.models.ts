import type { Doctor } from './doctor.models';
import type { Appointment } from './appointment.models';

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

export interface ScheduleDaySlot {
  time: string;
  available: boolean;
  appointment?: Appointment;
}
