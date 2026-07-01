import { useState } from "react";

import { useAuthStore } from "@/store/authStore";
import { Navigate } from "react-router-dom";
import { useLogin } from "@/Hooks/useAuth";

export const Login = () => {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { mutate, isPending } = useLogin();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ usuario, password });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center  p-4">
      {/* Card */}
      <div className="relative w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl shadow-purple-950/50 border border-white/5">
        {/* Left panel — brand */}
        <div className="relative hidden md:flex flex-col items-center justify-center gap-6 px-10 py-16 bg-linear-to-br from-[#1a0b2e] via-[#170a2c] to-[#0c0518] overflow-hidden">
          {/* ambient glow */}
          <div className="absolute -top-20 -left-16 w-72 h-72 rounded-full bg-fuchsia-600/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-violet-600/20 blur-3xl" />

          {/* logo mark */}
          <div className="relative z-10 w-20 h-20 rounded-full bg-linear-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center shadow-lg shadow-fuchsia-900/40 ring-4 ring-white/10">
            <span className="text-white text-3xl font-serif italic font-bold">
              D
            </span>
          </div>

          <div className="relative z-10 text-center space-y-2">
            <h1 className="text-3xl font-serif italic font-bold text-white tracking-wide">
              DOLUSA
            </h1>
            <p className="text-sm font-medium text-fuchsia-300/80 tracking-wide">
              Discoteca &amp; Club Nocturno
            </p>
          </div>

          {/* divider */}
          <div className="relative z-10 w-12 h-px bg-white/15" />

          <p className="relative z-10 text-xs text-white/40 max-w-55 text-center leading-relaxed">
            La noche empieza aquí. Acceso exclusivo para el equipo Dolusa.
          </p>
        </div>

        {/* Right panel — form, on white */}
        <div className="bg-white px-8 py-12 sm:px-12 flex flex-col justify-center">
          {/* mobile-only brand mark */}
          <div className="md:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-linear-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center">
              <span className="text-white text-lg font-serif italic font-bold">
                D
              </span>
            </div>
            <span className="font-serif italic font-bold text-lg text-[#1a0b2e]">
              DOLUSA
            </span>
          </div>

          <h2 className="text-2xl font-serif italic font-bold text-[#1a0b2e]">
            Bienvenido de vuelta
          </h2>
          <p className="text-sm text-gray-500 mt-1 mb-8">
            Ingresa tus credenciales para acceder
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="usuario"
                className="block text-xs font-semibold tracking-wide text-violet-700 uppercase mb-1.5"
              >
                Usuario
              </label>
              <input
                id="usuario"
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="admin"
                required
                autoFocus
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-[#1a0b2e] placeholder:text-gray-400 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-100"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold tracking-wide text-violet-700 uppercase mb-1.5"
              >
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  required
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 pr-11 text-sm text-[#1a0b2e] placeholder:text-gray-400 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400 hover:text-violet-600 transition"
                  tabIndex={-1}
                >
                  {showPassword ? "Ocultar" : "Ver"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full mt-2 rounded-lg bg-linear-to-r from-fuchsia-500 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-300/50 transition hover:shadow-violet-400/60 hover:brightness-105 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isPending && (
                <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
              )}
              {isPending ? "Ingresando..." : "Ingresar al sistema"}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-8">
            Solo personal autorizado · Dolusa © 2026
          </p>
        </div>
      </div>
    </div>
  );
};
