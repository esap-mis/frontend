export interface Patient {
  id: number;
  firstName: string;
  lastName: string;
  patronymic: string;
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
  address: string;
  phoneNumber: string;
  email: string;
}

export interface GenderOption {
  value: number;
  label: string;
}
