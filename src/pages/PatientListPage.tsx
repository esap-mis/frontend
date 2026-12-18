"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X as ClearIcon, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Link } from "react-router-dom";
import { patientService } from "@/services";
import { Skeleton } from "@/components/ui/skeleton";

export const PatientListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [page, setPage] = useState(Number(searchParams.get("page") || "0"));
  const [data, setData] = useState<any[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchPatients = async (p: number, q?: string) => {
    setLoading(true);
    try {
      if (q) {
        const parts = q.trim().split(/\s+/);
        const firstName = parts[0] || "";
        const lastName = parts[1] || "";
        const patronymic = parts[2] || "";
        const res = await patientService.search(firstName, patronymic, lastName);
        setData(res.content || []);
        setTotalPages(res.totalPages || 0);
      } else {
        const res = await patientService.getList(p);
        setData(res.content || []);
        setTotalPages(res.totalPages || 0);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients(page, query || undefined);
  }, [page, query]);

  const handleSearch = () => {
    setPage(0);
    setSearchParams({ q: searchTerm, page: "0" });
  };

  const handleClear = () => {
    setSearchTerm("");
    setQuery("");
    setSearchParams({}, { replace: true });
    fetchPatients(0);
  };

  const debouncedSearch = (() => {
    let timer: ReturnType<typeof setTimeout>;
    return () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setQuery(searchTerm);
        setSearchParams({ q: searchTerm, page: "0" });
      }, 300);
    };
  })();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Пациенты</h1>
          <p className="text-muted-foreground">Реестр пациентов медицинской организации.</p>
        </div>
        <Button asChild>
          <Link to="/patient/new">
            <UserPlus className="mr-2 h-4 w-4" /> Новый пациент
          </Link>
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-full max-w-2xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="patient-search"
            placeholder="Поиск по ФИО…"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              debouncedSearch();
            }}
            className="pl-10"
          />
          {searchTerm && (
            <button
              onClick={handleClear}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Очистить"
            >
              <ClearIcon className="h-4 w-4" />
            </button>
          )}
        </div>
        <Button onClick={handleSearch}>Искать</Button>
      </div>

      <Card>
        <CardContent>
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">ID</TableHead>
                  <TableHead>ФИО</TableHead>
                  <TableHead className="w-48">Дата рождения</TableHead>
                  <TableHead className="w-40">Телефон</TableHead>
                  <TableHead className="w-32">E-mail</TableHead>
                  <TableHead className="w-48">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-40 flex items-center justify-center text-muted-foreground">
                      <Skeleton className="h-8 w-32" />
                    </TableCell>
                  </TableRow>
                ) : data.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-40 flex items-center justify-center text-muted-foreground">
                      Пациентов не найдено
                    </TableCell>
                  </TableRow>
                ) : (
                  data.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-mono text-sm text-muted-foreground">#{p.id}</TableCell>
                      <TableCell className="font-medium">
                        {p.lastName} {p.firstName} {p.patronymic}
                      </TableCell>
                      <TableCell>{p.birthDate}</TableCell>
                      <TableCell>{p.phoneNumber}</TableCell>
                      <TableCell>{p.email}</TableCell>
                      <TableCell className="flex gap-2">
                        <Link to={`/patient/${p.id}`} className="text-sm text-primary hover:underline">Карточка</Link>
                        <Link to={`/medicalCard/${p.id}`} className="text-sm text-primary hover:underline">Медкарта</Link>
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
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === 0}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Назад
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages - 1}
                  onClick={() => setPage((p) => p + 1)}
                >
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
