"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/services/api";
import { UserPlus, Mail, Lock, ShieldCheck } from "lucide-react";

const doctorSchema = {
  firstName: "",
  lastName: "",
  patronymic: "",
  specialization: "",
  gender: "1",
  email: "",
  phoneNumber: "",
  address: "",
};

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"doctor" | "clinic" | "success">("doctor");
  const [formData, setFormData] = useState<any>({ ...doctorSchema });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fields = [
    { key: "firstName", label: "Имя", placeholder: "Иван", icon: <UserPlus className="h-4 w-4" /> },
    { key: "lastName", label: "Фамилия", placeholder: "Иванов", icon: <UserPlus className="h-4 w-4" /> },
    { key: "patronymic", label: "Отчество", placeholder: "Иванович", icon: <UserPlus className="h-4 w-4" /> },
    { key: "specialization", label: "Специализация", placeholder: "Терапевт", icon: <ShieldCheck className="h-4 w-4" /> },
    { key: "email", label: "E-mail", placeholder: "ivanov@clinic.ru", type: "email", icon: <Mail className="h-4 w-4" /> },
    { key: "phoneNumber", label: "Телефон", placeholder: "+7 999 000-00-00", type: "tel", icon: <Lock className="h-4 w-4" /> },
    { key: "address", label: "Адрес", placeholder: "г. Москва, ул. Ленина, 1", icon: <Mail className="h-4 w-4" /> },
  ];

  const handleChange = (key: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
  };

  const genderLabel = formData.gender === "1" ? "Мужской" : "Женский";

  const submitDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.post("/auth/registration/doctor", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        patronymic: formData.patronymic,
        specialization: formData.specialization,
        gender: Number(formData.gender),
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        address: formData.address,
      });
      const data = res.data;
      setStep("success");
      ;(window as any).__esapRegCreds = data;
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Ошибка регистрации");
    } finally {
      setIsLoading(false);
    }
  };

  const submitClinic = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.post("/auth/registration/clinic", {
        clinic: {
          name: formData.clinicName,
          address: formData.clinicAddress,
          phone: formData.clinicPhone,
        },
        doctor: formData,
      });
      const data = res.data;
      setStep("success");
      ;(window as any).__esapRegCreds = data;
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Ошибка регистрации клиники");
    } finally {
      setIsLoading(false);
    }
  };

  if (step === "success") {
    const creds = (window as any).__esapRegCreds || {};
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/50 px-4">
        <Card className="w-full md:w-[440px] shadow-xl text-center">
          <CardHeader className="space-y-6">
            <div className="flex items-center justify-center space-y-2">
              <div className="h-12 w-12 rounded-xl bg-green-500 flex items-center justify-center text-white text-xl font-bold">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <CardTitle className="text-2xl">Регистрация завершена</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Логин: <span className="font-mono font-medium">{creds.login || "—"}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              Пароль: <span className="font-mono font-medium">{creds.password || "—"}</span>
            </p>
            <div className="text-muted-foreground text-xs mt-4">
              Сохраните учетные данные для входа в систему.
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={() => navigate("/login")} className="w-full">
              Войти в систему
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/50 px-4">
      <Card className="w-full md:w-[480px] shadow-xl">
        <CardHeader className="space-y-6">
          <div className="flex flex-col items-center space-y-2">
            <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
              <UserPlus className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl">
              {step === "doctor" ? "Регистрация врача" : "Данные клиники"}
            </CardTitle>
            <CardDescription>
              Заполните форму для создания учетной записи медицинского сотрудника.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="rounded-lg bg-destructive/10 p-3 text-destructive text-sm border border-destructive/20">
              {error}
            </div>
          )}
          {step === "doctor" ? (
            <form onSubmit={submitDoctor} className="space-y-3">
              {fields.map((f) => (
                <div key={f.key} className="space-y-2">
                  <Label htmlFor={f.key}>{f.label}</Label>
                  <Input
                    id={f.key}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={formData[f.key] || ""}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                  />
                </div>
              ))}
              <div className="space-y-2">
                <Label htmlFor="gender">Пол</Label>
                <select
                  id="gender"
                  defaultValue="1"
                  onChange={(e) => handleChange("gender", e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="1">Мужской</option>
                  <option value="2">Женский</option>
                </select>
                <p className="text-xs text-muted-foreground mt-1">
                  Выбрано: <span className="font-medium">{genderLabel}</span>
                </p>
              </div>
            </form>
          ) : (
            <form onSubmit={submitClinic} className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="clinicName">Название клиники</Label>
                <Input
                  id="clinicName"
                  placeholder="Городская поликлиника №1"
                  value={formData.clinicName || ""}
                  onChange={(e) => handleChange("clinicName", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="clinicAddress">Адрес клиники</Label>
                <Input
                  id="clinicAddress"
                  placeholder="г. Москва, ул. example, 1"
                  value={formData.clinicAddress || ""}
                  onChange={(e) => handleChange("clinicAddress", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="clinicPhone">Телефон клиники</Label>
                <Input
                  id="clinicPhone"
                  type="tel"
                  placeholder="+7 495 000-00-00"
                  value={formData.clinicPhone || ""}
                  onChange={(e) => handleChange("clinicPhone", e.target.value)}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Данные врача уже заполнены на предыдущем этапе.
              </p>
            </form>
          )}
        </CardContent>
        <CardFooter className="pt-6">
          <Button type="submit" form={step === "doctor" ? "doctor-form" : "clinic-form"} className="w-full" disabled={isLoading}>
            {isLoading ? "Отправка…" : step === "doctor" ? "Далее — клиника" : "Завершить регистрацию"}
          </Button>
          <form id={step === "doctor" ? "doctor-form" : "clinic-form"} style={{ display: "none" }} onSubmit={step === "doctor" ? submitDoctor : submitClinic} />
          {step === "doctor" && (
            <p className="text-xs text-muted-foreground text-center">
              После заполнения данных врача укажите информацию о клинике.
            </p>
          )}
        </CardFooter>
      </Card>
      <div className="absolute bottom-4 right-4 text-xs text-muted-foreground">
        ЕСАП v2.0 &nbsp;|&nbsp; <Link to="/login" className="text-primary hover:underline">Вход</Link>
      </div>
    </div>
  );
};
