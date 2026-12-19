import { Patient } from './patient.models';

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

export interface MedicalCard {
  id: number;
  patient: Patient;
  medicalRecord: MedicalRecord[];
}

export interface SaveMedicalRecordDTO {
  record: string;
  fioAndSpecializationDoctor: string;
  date: string;
  analyzes: { name: string }[];
}
