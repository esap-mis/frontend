"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  Calendar,
  FileText,
  Building2,
} from "lucide-react";
import { patientService, doctorService } from "@/services";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const statItems = [
  {
    key: "patients",
    title: "Пациентов",
    value: "—",
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    key: "doctors",
    title: "Врачей",
    value: "—",
    icon: Calendar,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    key: "appointments",
    title: "Приемов сегодня",
    value: "—",
    icon: Calendar,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    key: "medicalCards",
    title: "Медкарт",
    value: "—",
    icon: FileText,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

export const HomePage = () => {
  const [stats, setStats] = useState<Record<string, number>>({});
  const [latestPatients, setLatestPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const [patientCount, doctorCount, latest] = await Promise.all([
          patientService.getCount(),
          doctorService.getCount(),
          patientService.getLatest(),
        ]);
        if (!cancelled) {
          setStats({ patients: patientCount, doctors: doctorCount });
          setLatestPatients(latest || []);
        }
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Панель управления</h1>
          <p className="text-muted-foreground">
            Обзор состояния системы ЕСАП на {new Date().toLocaleDateString("ru-RU")}
          </p>
        </div>
        <Link to="/patient/new">
          <Button>Новый пациент</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((item) => (
          <Card key={item.title} className={item.bg}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
              <item.icon className={cn("h-4 w-4", item.color)} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loading ? <Skeleton className="h-6 w-20" /> : (stats[item.key] ?? item.value)}</div>
              <CardDescription className="text-xs">
                {loading ? "Загрузка…" : "актуальные данные"}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Последние зарегистрированные пациенты</CardTitle>
            <CardDescription>Список пациентов, добавленных в систему последними.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ФИО</TableHead>
                    <TableHead>Дата рождения</TableHead>
                    <TableHead>Пол</TableHead>
                    <TableHead>Телефон</TableHead>
                    <TableHead className="w-24">Действие</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading || latestPatients.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-32 flex items-center justify-center text-muted-foreground">
                        {loading ? "Загрузка пациентов…" : "Пациентов пока нет"}
                      </TableCell>
                    </TableRow>
                  ) : (
                    latestPatients.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">
                          {p.lastName} {p.firstName} {p.patronymic}
                        </TableCell>
                        <TableCell>{p.birthDate}</TableCell>
                        <TableCell>{p.gender === 1 ? "Мужской" : "Женский"}</TableCell>
                        <TableCell>{p.phoneNumber}</TableCell>
                        <TableCell>
                          <Link to={`/patient/${p.id}`} className="text-sm text-primary hover:underline">
                            Открыть
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Быстрые действия</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              className="w-full justify-start gap-2"
              asChild
              variant="outline"
            >
              <Link to="/patient/new">
                <Users className="h-4 w-4" /> Добавить пациента
              </Link>
            </Button>
            <Button
              className="w-full justify-start gap-2"
              asChild
              variant="outline"
            >
              <Link to="/patients">
                <Users className="h-4 w-4" /> Все пациенты
              </Link>
            </Button>
            <Button
              className="w-full justify-start gap-2"
              asChild
              variant="outline"
            >
              <Link to="/doctors">
                <Building2 className="h-4 w-4" /> Список врачей
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};


