"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/services/api";
import { ShieldCheck } from "lucide-react";

const loginSchema = z.object({
  login: z.string().min(2, { message: "Минимум 2 символа" }),
  password: z.string().min(4, { message: "Минимум 4 символа" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage = () => {
  const navigate = useNavigate();
  const { saveToken, saveLogin, saveRoles } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { login: "", password: "" },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.post<{ jwt: string; login: string; roles: string | string[] }>("/auth/login", data);
      const dataRes = res.data;
      const roles = Array.isArray(dataRes.roles) ? dataRes.roles.join(",") : String(dataRes.roles || "");
      saveToken(dataRes.jwt);
      saveLogin(dataRes.login);
      saveRoles(roles);
      setSuccess(true);
      setTimeout(() => navigate("/"), 800);
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Неверный логин или пароль");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/50 px-4">
      <Card className="w-full md:w-[440px] shadow-xl">
        <CardHeader className="space-y-6">
          <div className="flex flex-col items-center space-y-2">
            <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl">Вход в ЕСАП</CardTitle>
            <CardDescription>
              Единая система амбулаторно-поликлинической помощи
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="rounded-lg bg-destructive/10 p-3 text-destructive text-sm border border-destructive/20">
              {error}
            </div>
          )}
          {success && (
            <div className="rounded-lg bg-green-50 p-3 text-green-800 text-sm border border-green-100">
              Вы успешно вошли в систему. Перенаправление…
            </div>
          )}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="login">Логин</Label>
              <Input
                id="login"
                placeholder="Введите логин"
                {...register("login")}
                disabled={isLoading}
              />
              {errors.login && <span className="text-destructive text-xs">{errors.login.message}</span>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Пароль</Label>
              <Input
                id="password"
                type="password"
                placeholder="Введите пароль"
                {...register("password")}
                disabled={isLoading}
              />
              {errors.password && <span className="text-destructive text-xs">{errors.password.message}</span>}
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-3 pt-6">
          <Button type="submit" form="login-form" className="w-full" disabled={isLoading}>
            {isLoading ? "Вход…" : "Войти"}
          </Button>
          <form id="login-form" style={{ display: "none" }} onSubmit={handleSubmit(onSubmit)} />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <Link to="/password/reset" className="text-primary hover:underline">
              Забыли пароль?
            </Link>
            <Link to="/register" className="text-primary hover:underline">
              Нет аккаунта? Зарегистрироваться
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};
