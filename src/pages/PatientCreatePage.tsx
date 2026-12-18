"use client";

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/services/api";
import { toast } from "sonner";

const genderOptions = [
  { value: "1", label: "Мужской" },
  { value: "2", label: "Женский" },
];

export const PatientCreatePage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    patronymic: "",
    birthDate: "",
    gender: "1",
    email: "",
    phoneNumber: "",
    address: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      await api.post("/patient", {
        firstName: form.firstName,
        lastName: form.lastName,
        patronymic: form.patronymic,
        birthDate: form.birthDate,
        gender: Number(form.gender),
        email: form.email,
        phoneNumber: form.phoneNumber,
        address: form.address,
      });
      toast.success("Пациент успешно добавлен");
      navigate("/patients");
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Не удалось создать пациента");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Новый пациент</h1>
          <p className="text-muted-foreground">Зарегистрируйте пациента в системе ЕСАП.</p>
        </div>
        <Button asChild>
          <Link to="/patients">
            <span className="mr-2 h-4 w-4">←</span> К списку пациентов
          </Link>
        </Button>
      </div>

      {error && (
        <div className="rounded-lg bg-destructive/10 p-3 text-destructive text-sm border border-destructive/20">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Персональные данные</CardTitle>
          <CardDescription>Заполните все обязательные поля для регистрации пациента.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Имя</Label>
              <Input
                placeholder="Иван"
                value={form.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Фамилия</Label>
              <Input
                placeholder="Иванов"
                value={form.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Отчество</Label>
              <Input
                placeholder="Иванович"
                value={form.patronymic}
                onChange={(e) => handleChange("patronymic", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Дата рождения</Label>
              <Input
                type="date"
                value={form.birthDate}
                onChange={(e) => handleChange("birthDate", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Пол</Label>
              <Select
                defaultValue="1"
                onValueChange={(value) => handleChange("gender", value as string)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Выберите пол" />
                </SelectTrigger>
                <SelectContent>
                  {genderOptions.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label>E-mail</Label>
              <Input
                type="email"
                placeholder="ivanov@example.com"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label>Телефон</Label>
              <Input
                type="tel"
                placeholder="+7 999 000-00-00"
                value={form.phoneNumber}
                onChange={(e) => handleChange("phoneNumber", e.target.value)}
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label>Адрес</Label>
              <Input
                placeholder="г. Москва, ул. Ленина, д. 1, кв. 10"
                value={form.address}
                onChange={(e) => handleChange("address", e.target.value)}
              />
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end gap-3 pt-6">
          <Button type="button" asChild variant="outline">
            <Link to="/patients">Отмена</Link>
          </Button>
          <Button type="submit" form="create-form" disabled={isLoading}>
            {isLoading ? "Создание…" : "Добавить пациента"}
          </Button>
          <form id="create-form" style={{ display: "none" }} onSubmit={handleSubmit} />
        </CardFooter>
      </Card>
    </div>
  );
};
