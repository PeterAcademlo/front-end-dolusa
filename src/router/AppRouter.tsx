import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Login } from "@/pages/Login/Login";
import { Dashboard } from "@/pages/Dashboard/Dashboard";
import { EventosList } from "@/pages/Eventos/EventosList";
import { ReservasList } from "@/pages/Reservas/ReservasList";
import { PagosList } from "@/pages/Pagos/PagosList";
import { AreasList } from "@/pages/Areas/AreasList";
import { UsuariosList } from "@/pages/Usuarios/UsuariosList";
import { ProtectedRoute } from "./ProtectedRoute";
import { Layout } from "@/components/layouts/Layout";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/eventos" element={<EventosList />} />
            <Route path="/reservas" element={<ReservasList />} />
            <Route path="/pagos" element={<PagosList />} />
            <Route path="/areas" element={<AreasList />} />
            <Route path="/usuarios" element={<UsuariosList />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
