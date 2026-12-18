"use client";

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/services/api";
import { Lock, Mail, ArrowLeft } from "lucide-react";

export const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      await api.post("/auth/password/reset", { login, password });
      setSuccess(true);
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Ошибка сброса пароля");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/50 px-4">
        <Card className="w-full md:w-[440px] shadow-xl text-center">
          <CardHeader className="space-y-6">
            <div className="flex items-center justify-center space-y-2">
              <div className="h-12 w-12 rounded-xl bg-green-500 flex items-center justify-center text-white text-xl font-bold">
                <Lock className="h-6 w-6" />
              </div>
              <CardTitle className="text-2xl">Пароль обновлен</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Новый пароль успешно установлен. Теперь вы можете войти в систему.
            </p>
          </CardContent>
          <CardFooter>
            <Button onClick={() => navigate("/login")} className="w-full">
              Войти
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/50 px-4">
      <Card className="w-full md:w-[440px] shadow-xl">
        <CardHeader className="space-y-6">
          <Link to="/login" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" /> Вернуться к входу
          </Link>
          <div className="flex flex-col items-center space-y-2">
            <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
              <Mail className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl">Восстановление пароля</CardTitle>
            <CardDescription>
              Укажите логин и новый пароль для доступа к системе.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="rounded-lg bg-destructive/10 p-3 text-destructive text-sm border border-destructive/20">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="login">Логин</Label>
              <Input
                id="login"
                placeholder="Введите логин"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Новый пароль</Label>
              <Input
                id="password"
                type="password"
                placeholder="Придумайте пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </form>
        </CardContent>
        <CardFooter className="pt-6">
          <Button type="submit" form="reset-form" className="w-full" disabled={isLoading || !login || !password}>
            {isLoading ? "Отправка…" : "Установить пароль"}
          </Button>
          <form id="reset-form" style={{ display: "none" }} onSubmit={handleSubmit} />
        </CardFooter>
      </Card>
    </div>
  );
};
