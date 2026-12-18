"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { scheduleService } from "@/services";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import moment from "moment";
import { Calendar } from "lucide-react";

export const QueuePage = () => {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (scheduleService as any).getByDay()
      .then((res: any) => { if (!cancelled) setSchedules(res || []); })
      .catch(() => { if (!cancelled) setSchedules([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const appointments = (schedules || []).flatMap((s) => (s.appointments || []).map((a: any) => ({ ...a, schedule: s })));
  appointments.sort((a: any, b: any) => {
    const ta = moment(a.startAppointments, "HH:mm:ss");
    const tb = moment(b.startAppointments, "HH:mm:ss");
    if (ta.isBefore(tb)) return -1;
    if (ta.isAfter(tb)) return 1;
    return 0;
  });

  const today = moment().locale("ru").format("D MMMM, YYYY г.");
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Очередь приемов</h1>
          <p className="text-muted-foreground">{today} — журнал пациентов на сегодня.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Расписание на сегодня</CardTitle>
          <CardDescription>Очередь пациентов по времени записи.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="h-64 flex flex-col items-center justify-center text-muted-foreground space-y-2">
              <Skeleton className="h-8 w-32" />
              <p>Загрузка расписания…</p>
            </div>
          ) : appointments.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-muted-foreground space-y-2">
              <Calendar className="h-16 w-16 opacity-20" />
              <p>На сегодня записей нет</p>
            </div>
          ) : (
            <div className="rounded-md border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-24">Время</TableHead>
                    <TableHead>Пациент</TableHead>
                    <TableHead className="w-48">Врач</TableHead>
                    <TableHead className="w-32">Статус</TableHead>
                    <TableHead className="w-40">Действие</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments.map((a: any) => (
                    <TableRow key={a.id}>
                      <TableCell className="font-mono text-sm">
                        {moment(a.startAppointments, "HH:mm:ss").format("HH:mm")}
                      </TableCell>
                      <TableCell className="font-medium">
                        {a.patient.lastName} {a.patient.firstName} {a.patient.patronymic}
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">
                          {a.schedule.doctor.lastName} {a.schedule.doctor.firstName}
                        </span>
                        <p className="text-xs text-muted-foreground">{a.schedule.doctor.specialization}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="success">Запланирован</Badge>
                      </TableCell>
                      <TableCell>
                        <Link to={`/medicalCard/${a.patient.id}`} className="text-sm text-primary hover:underline">
                          Открыть карту
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
