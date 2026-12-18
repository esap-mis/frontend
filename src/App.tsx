"use client";

import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { LoginPage } from "@/pages/auth/LoginPage";
import { RegisterPage } from "@/pages/auth/RegisterPage";
import { ResetPasswordPage } from "@/pages/auth/ResetPasswordPage";
import { HomePage } from "@/pages/HomePage";
import { PatientListPage } from "@/pages/PatientListPage";
import { PatientCreatePage } from "@/pages/PatientCreatePage";
import { PatientDetailPage } from "@/pages/PatientDetailPage";
import { MedicalCardPage } from "@/pages/MedicalCardPage";
import { DoctorListPage } from "@/pages/DoctorListPage";
import { DoctorDetailPage } from "@/pages/DoctorDetailPage";
import { QueuePage } from "@/pages/QueuePage";
import { useAuth } from "@/hooks/useAuth";

const App = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const publicRoutes = ["/login", "/register", "/password/reset"];

  if (isAuthenticated() && publicRoutes.includes(location.pathname)) {
    return <Navigate to="/" replace />;
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/password/reset" element={<ResetPasswordPage />} />

      {isAuthenticated() ? (
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="patients" element={<PatientListPage />} />
          <Route path="patient/new" element={<PatientCreatePage />} />
          <Route path="patient/:patientId" element={<PatientDetailPage />} />
          <Route path="medicalCard/:patientId" element={<MedicalCardPage />} />
          <Route path="doctors" element={<DoctorListPage />} />
          <Route path="doctor/:doctorId" element={<DoctorDetailPage />} />
          <Route path="queue" element={<QueuePage />} />
        </Route>
      ) : (
        <Route path="*" element={<Navigate to="/login" replace />} />
      )}
    </Routes>
  );
};

export default App;
