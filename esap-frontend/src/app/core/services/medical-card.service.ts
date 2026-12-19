import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { MedicalCard, MedicalRecord, SaveMedicalRecordDTO } from '../models/medical-record.models';

const MEDICAL_CARD_URL = '/api/medicalCard';

@Injectable({ providedIn: 'root' })
export class MedicalCardService {
  private api = inject(ApiService);

  getByPatient(patientId: number): Observable<MedicalCard> {
    return this.api.get<MedicalCard>(`${MEDICAL_CARD_URL}/patient/${patientId}`);
  }

  saveRecord(patientId: number, body: SaveMedicalRecordDTO): Observable<MedicalCard> {
    return this.api.post<MedicalCard>(`${MEDICAL_CARD_URL}/patient/${patientId}`, body);
  }
}
