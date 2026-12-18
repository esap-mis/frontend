"use client";

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";
import { medicalService } from "@/services";
import { toast } from "sonner";
import { FileText, Plus } from "lucide-react";

export const MedicalCardPage = () => {
  const { patientId } = useParams<{ patientId: string }>();
  const id = Number(patientId);
  const [card, setCard] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [record, setRecord] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    medicalService.getCard(id)
      .then((c) => { if (!cancelled) setCard(c); })
      .catch(() => { if (!cancelled) setCard(null); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [id]);

  const saveRecord = async () => {
    if (!record.trim()) return;
    setIsSaving(true);
    try {
      await medicalService.saveRecord(id, {
        id: 0,
        record,
        fioAndSpecializationDoctor: "Текущий врач",
        date: new Date().toISOString(),
        analyzes: [],
      } as any);
      toast.success("Запись сохранена");
      setRecord("");
      medicalService.getCard(id).then((c) => setCard(c));
    } catch {
      toast.error("Не удалось сохранить запись");
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">Медкарта пациента</h1>
        <Card className="h-64"><CardContent className="flex items-center justify-center"><div className="h-8 w-32 animate-pulse rounded-full bg-muted" /></CardContent></Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Медкарта пациента</h1>
          <p className="text-muted-foreground">История болезни и назначения врача.</p>
        </div>
        <Button asChild>
          <Link to={`/patient/${id}`}>
            <span className="mr-2 h-4 w-4">←</span> Назад к пациенту
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>История медицинских записей</CardTitle>
          <CardDescription>Все записи, внесенные врачами в карту пациента.</CardDescription>
        </CardHeader>
        <CardContent>
          {(card?.medicalRecord || []).length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-muted-foreground space-y-2">
              <FileText className="h-12 w-12 opacity-20" />
              <p>Записей пока нет. Добавьте первую запись ниже.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {(card.medicalRecord || []).map((r: any) => (
                <div key={r.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">{r.date}</span>
                    <span className="text-xs font-semibold bg-primary/10 text-primary rounded px-2 py-0.5">
                      Врач
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{r.fioAndSpecializationDoctor}</p>
                  <p className="text-sm">{r.record}</p>
                  {(r.analyzes || []).length > 0 && (
                    <div className="mt-3 pt-3 border-t border-border">
                      <p className="text-xs font-semibold text-muted-foreground mb-1">Анализы:</p>
                      <ul className="text-sm space-y-1">
                        {(r.analyzes || []).map((a: any) => (
                          <li key={a.id} className="flex gap-2">
                            <span className="text-muted-foreground">{a.name}:</span>
                            <span>{a.result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Добавить новую запись</CardTitle>
          <CardDescription>Внесите осмотр, диагноз и назначения.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={(e) => { e.preventDefault(); saveRecord(); }} className="space-y-4">
            <div className="space-y-2">
              <Label>Запись о состоянии пациента</Label>
              <Textarea
                id="record"
                value={record}
                onChange={(e) => setRecord(e.target.value)}
                rows={4}
                placeholder="Жалобы, осмотр, диагноз, назначения…"
                className="min-h-[120px]"
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={isSaving || !record.trim()}>
                {isSaving ? "Сохранение…" : <><Plus className="mr-2 h-4 w-4" /> Сохранить запись</>}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
