import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: "bx bx-home-alt" },
  { to: "/eventos", label: "Eventos", icon: "bx bx-calendar-event" },
  { to: "/reservas", label: "Reservas", icon: "bx bx-book-content" },
  { to: "/pagos", label: "Pagos", icon: "bx bx-credit-card" },
  { to: "/areas", label: "Áreas", icon: "bx bx-grid-alt" },
  { to: "/usuarios", label: "Usuarios", icon: "bx bx-user" },
];

export const Sidebar = () => {
  return (
    <aside className="relative w-64 h-full flex flex-col overflow-hidden bg-linear-to-b from-[#1a0b2e] via-[#170a2c] to-[#0c0518] border-r border-white/5">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -top-16 -left-12 w-56 h-56 rounded-full bg-fuchsia-600/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -right-10 w-56 h-56 rounded-full bg-violet-600/15 blur-3xl" />

      {/* brand */}
      <div className="relative z-10 px-5 py-5 border-b border-white/10 flex items-center gap-3">
        <div className="w-9 h-9 shrink-0 rounded-full bg-[#13002b] flex items-center justify-center ring-2 ring-white/10">
          <span className="text-white text-sm font-serif italic font-bold">
            D
          </span>
        </div>
        <div>
          <h1 className="text-lg font-serif italic font-bold text-white leading-tight">
            DOLUSA
          </h1>
          <p className="text-[11px] text-white/40 leading-tight">
            Panel de administración
          </p>
        </div>
      </div>

      {/* nav */}
      <nav className="relative z-10 flex-1 px-3 py-4 space-y-3 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-all ${
                isActive
                  ? "bg-[#13002b] text-white font-semibold shadow shadow-white "
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <i
                  className={`${item.icon} text-lg ${
                    isActive
                      ? "text-white "
                      : "text-white/40"
                  } transition-colors`}
                ></i>
                <span>{item.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/80" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* footer */}
      <div className="relative z-10 px-4 py-4 border-t border-white/10 text-center">
        <p className="text-[11px] text-white/30">Solo personal autorizado</p>
        <p className="text-[10px] text-white/20 mt-0.5">Dolusa © 2026</p>
      </div>
    </aside>
  );
};
