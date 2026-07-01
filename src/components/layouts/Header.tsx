import { useAuthStore } from "@/store/authStore";

import { Dropdown } from "@/components/common";
import { useLogout } from "@/Hooks/useAuth";

export const Header = () => {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();

  const usuario = user?.usuario || "Admin";
  const roles = user?.roles?.join(", ") || "admin";
  const initial = usuario.charAt(0).toUpperCase();

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6">
      {/* left: breadcrumb / status placeholder */}
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        <span className="text-xs text-gray-400">Sistema en línea</span>
      </div>

      {/* right: user */}
      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-[#1a0b2e] leading-tight">
            {usuario}
          </p>
          <p className="text-[11px] text-violet-500 leading-tight capitalize">
            {roles}
          </p>
        </div>

        <Dropdown
          trigger={
            <button className="group">
              <div className="w-10 h-10 rounded-full bg-[#13002b] text-white flex items-center justify-center font-serif font-bold text-base shadow-sm ring-2 ring-transparent transition group-hover:ring-violet-200">
                {initial}
              </div>
            </button>
          }
          align="right"
        >
          <ul className="p-2 ">
            <li className="px-3 py-2 border-b border-gray-100 mb-1">
              <p className="text-sm font-semibold text-[#1a0b2e]">{usuario}</p>
              <p className="text-xs text-gray-400 capitalize">{roles}</p>
            </li>
            <li>
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-rose-600 hover:bg-rose-50 transition"
              >
                <i className="bx bx-log-out text-lg"></i>
                Cerrar sesión
              </button>
            </li>
          </ul>
        </Dropdown>
      </div>
    </header>
  );
};
