export interface Page<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
}

export interface AppointmentsCountByDayDTO {
  date: string;
  count: number;
}

export interface PatientStatisticsByGenderDTO {
  male: number;
  female: number;
}

export interface PatientStatisticsByAgeDTO {
  child: number;
  adult: number;
  elderly: number;
}
