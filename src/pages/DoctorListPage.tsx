"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Link } from "react-router-dom";
import { doctorService } from "@/services";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Stethoscope } from "lucide-react";

export const DoctorListPage = () => {
  const [page, setPage] = useState(0);
  const [data, setData] = useState<any[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    doctorService.getList(page)
      .then((res) => {
        if (!cancelled) {
          setData(res.content || []);
          setTotalPages(res.totalPages || 0);
        }
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [page]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Врачи</h1>
          <p className="text-muted-foreground">Специалисты медицинской организации.</p>
        </div>
        <Button asChild variant="outline">
          <Link to="/doctors/new">Новый врач</Link>
        </Button>
      </div>

      <Card>
        <CardContent>
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">ID</TableHead>
                  <TableHead>ФИО</TableHead>
                  <TableHead className="w-48">Специализация</TableHead>
                  <TableHead className="w-40">Пол</TableHead>
                  <TableHead className="w-40">Графики</TableHead>
                  <TableHead className="w-48">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-48 flex items-center justify-center text-muted-foreground">
                      <Skeleton className="h-8 w-32" />
                    </TableCell>
                  </TableRow>
                ) : data.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-48 flex items-center justify-center text-muted-foreground">
                      Врачей не найдено
                    </TableCell>
                  </TableRow>
                ) : (
                  data.map((d) => (
                    <TableRow key={d.id}>
                      <TableCell className="font-mono text-sm text-muted-foreground">#{d.id}</TableCell>
                      <TableCell className="font-medium">
                        {d.lastName} {d.firstName} {d.patronymic}
                      </TableCell>
                      <TableCell>
                        <span className="flex items-center gap-1.5 text-sm">
                          <Stethoscope className="h-3.5 w-3.5 text-muted-foreground" />
                          {d.specialization}
                        </span>
                      </TableCell>
                      <TableCell>{d.gender === 1 ? "Мужской" : "Женский"}</TableCell>
                      <TableCell className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm">{d.schedules?.length || 0}</span>
                      </TableCell>
                      <TableCell className="flex gap-2">
                        <Link to={`/doctor/${d.id}`} className="text-sm text-primary hover:underline">Профиль</Link>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          {totalPages > 0 && (
            <CardFooter className="flex items-center justify-between border-t pt-4">
              <div className="text-xs text-muted-foreground">
                Страница {page + 1} из {totalPages}
              </div>
              <div className="flex items-center gap-1">
                <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
                  Назад
                </Button>
                <Button variant="outline" size="sm" disabled={page >= totalPages - 1} onClick={() => setPage((p) => p + 1)}>
                  Вперед
                </Button>
              </div>
            </CardFooter>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
