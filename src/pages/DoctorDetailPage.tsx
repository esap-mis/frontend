"use client";

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { doctorService } from "@/services";
import { User, Stethoscope, Calendar, MapPin } from "lucide-react";

export const DoctorDetailPage = () => {
  const { doctorId } = useParams<{ doctorId: string }>();
  const id = Number(doctorId);
  const [doctor, setDoctor] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    doctorService.getById(id)
      .then((d) => { if (!cancelled) setDoctor(d); })
      .catch(() => { if (!cancelled) setDoctor(null); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [id]);

  if (loading || !doctor) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">Врач</h1>
        <Card className="h-64"><CardContent className="flex items-center justify-center"><div className="h-8 w-32 animate-pulse rounded-full bg-muted" /></CardContent></Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {doctor.lastName} {doctor.firstName} {doctor.patronymic}
          </h1>
          <p className="text-muted-foreground">Врач №{doctor.id}</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link to="/doctors">
              <User className="mr-2 h-4 w-4" /> К списку врачей
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Персональные данные</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">{doctor.lastName} {doctor.firstName} {doctor.patronymic}</p>
                <p className="text-sm text-muted-foreground">Врач №{doctor.id}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Stethoscope className="h-5 w-5 text-muted-foreground" />
              <p className="font-medium">{doctor.specialization}</p>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Пол: {doctor.gender === 1 ? "Мужской" : "Женский"}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <p className="text-sm">{doctor.clinic?.name || "—"}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>График приемов</CardTitle>
          </CardHeader>
          <CardContent>
            {(doctor.schedules || []).length === 0 ? (
              <div className="h-48 flex flex-col items-center justify-center text-muted-foreground space-y-2">
                <Calendar className="h-12 w-12 opacity-20" />
                <p>Записей в расписании нет</p>
              </div>
            ) : (
              <div className="space-y-3">
                {(doctor.schedules || []).map((s: any) => (
                  <div key={s.id} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{s.date}</span>
                      <span className="text-xs font-semibold bg-primary/10 text-primary rounded px-2 py-0.5">
                        {s.startDoctorAppointment} – {s.endDoctorAppointment}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Приемов: {s.appointments?.length || 0}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
