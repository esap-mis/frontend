"use client";

import { Link, useLocation, Outlet } from "react-router-dom";
import { LogOut, LayoutDashboard, Users, Building2, Calendar, Menu, UserPlus } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { ROUTES } from "@/utils/constants";
import { cn } from "@/lib/utils";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: ROUTES.HOME, label: "Главная", icon: LayoutDashboard },
  { href: ROUTES.PATIENTS, label: "Пациенты", icon: Users },
  { href: ROUTES.DOCTORS, label: "Врачи", icon: Building2 },
];

export const Sidebar = () => {
  const { signOut, hasRole } = useAuth();
  const location = useLocation();
  const isDoctor = hasRole("ROLE_DOCTOR") || hasRole("ROLE_CHIEF_DOCTOR");

  const isActive = (href: string) => location.pathname === href || location.pathname.startsWith(href + "/");

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-background flex flex-col">
      <div className="flex items-center justify-between h-12 px-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
            ЕСАП
          </div>
          <span className="font-semibold text-lg tracking-tight">ЕСАП</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
          {isDoctor && (
            <Link
              to={ROUTES.QUEUE}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <Calendar className="h-4 w-4" />
              Очередь приемов
            </Link>
          )}
        </nav>
        <div className="mt-8 border-t border-border pt-4">
          <nav className="space-y-1">
            <Link
              to={ROUTES.PATIENT_NEW}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <UserPlus className="h-4 w-4" />
              Новый пациент
            </Link>
          </nav>
        </div>
      </div>
      <div className="p-4 border-t border-border">
        <Button variant="outline" onClick={signOut} className="w-full text-sm">
          <LogOut className="mr-2 h-4 w-4" />
          Выйти
        </Button>
      </div>
    </aside>
  );
};

export const Topbar = () => {
  const { getLogin, getRoles } = useAuth();

  const roleLabels: Record<string, string> = {
    ROLE_DOCTOR: "Врач",
    ROLE_CHIEF_DOCTOR: "Заведующий",
    ROLE_ADMIN: "Администратор",
    ROLE_REGISTRAR: "Регистратура",
  };

  const userRoles = getRoles();
  const userRole = userRoles.find((r) => roleLabels[r]) || "";
  const roleLabel = roleLabels[userRole] || "Пользователь";

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-border bg-background/80 backdrop-blur px-6">
      <button className="md:hidden p-1 text-muted-foreground hover:text-foreground" aria-label="Открыть меню">
        <Menu className="h-5 w-5" />
      </button>
      <div className="ml-4 flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
          ЕСАП
        </div>
        <span className="font-semibold text-lg tracking-tight">ЕСАП</span>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-3 hidden md:flex">
        <div className="flex-col items-end text-right">
          <p className="text-sm font-medium">{getLogin() || "Пользователь"}</p>
          <p className="text-xs text-muted-foreground capitalize">{roleLabel}</p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                <AvatarFallback>
                  {getLogin()?.charAt(0).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => { window.location.href = "/login"; }}>
              Выйти из системы
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <Topbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
