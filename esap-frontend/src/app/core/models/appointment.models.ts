import { Patient } from './patient.models';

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
}
