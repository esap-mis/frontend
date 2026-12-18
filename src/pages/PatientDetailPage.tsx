"use client";

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { patientService, medicalService } from "@/services";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Mail, Phone, MapPin, FileText, Edit2 } from "lucide-react";

export const PatientDetailPage = () => {
  const { patientId } = useParams<{ patientId: string }>();
  const id = Number(patientId);
  const [patient, setPatient] = useState<any>(null);
  const [card, setCard] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const [p, c] = await Promise.all([
          patientService.getById(id),
          medicalService.getCard(id).catch(() => null),
        ]);
        if (!cancelled) {
          setPatient(p);
          setCard(c);
        }
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [id]);

  const genderLabel = patient?.gender === 1 ? "Мужской" : "Женский";

  if (loading || !patient) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">Пациент</h1>
        <Card className="h-64">
          <CardContent className="flex items-center justify-center">
            <Skeleton className="h-8 w-32" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {patient.lastName} {patient.firstName} {patient.patronymic}
          </h1>
          <p className="text-muted-foreground">Карточка пациента №{patient.id}</p>
        </div>
        <div className="flex gap-2">
          <Button asChild>
            <Link to={`/medicalCard/${id}`}>
              <FileText className="mr-2 h-4 w-4" /> Медкарта
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/patients">
              <Edit2 className="mr-2 h-4 w-4" /> К списку
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>ФИО</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">{patient.lastName} {patient.firstName} {patient.patronymic}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Пол</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant={patient.gender === 1 ? "default" : "secondary"}>
              {genderLabel}
            </Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Дата рождения</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">{patient.birthDate}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Телефон</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">{patient.phoneNumber}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Контактная информация</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <p>{patient.email || "—"}</p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-muted-foreground" />
              <p>{patient.phoneNumber}</p>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <p>{patient.address || "—"}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>История посещений</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Дата записи</TableHead>
                    <TableHead>Врач</TableHead>
                    <TableHead>Диагноз / Запись</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(card?.medicalRecord || []).length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={3} className="h-32 flex items-center justify-center text-muted-foreground">
                        Записей пока нет
                      </TableCell>
                    </TableRow>
                  ) : (
                    (card.medicalRecord || []).map((r: any) => (
                      <TableRow key={r.id}>
                        <TableCell>{r.date}</TableCell>
                        <TableCell className="font-medium">{r.fioAndSpecializationDoctor}</TableCell>
                        <TableCell>{r.record}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
