import {
  LayoutDashboard,
  LogOut,
  Store,
  Table2,
  UtensilsCrossed,
  CalendarRange,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Avatar from "../common/Avatar";
import NotificationDropdown from "../notification/NotificationDropdown";

const LINKS = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/restaurants", label: "Restaurants", icon: Store },
  { to: "/admin/reservations", label: "Reservations", icon: CalendarRange },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  const SidebarContent = (
    <>
      <Link to="/" className="mb-8 flex items-center gap-2 px-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ember-500 text-white">
          <UtensilsCrossed size={16} />
        </span>
        <span className="font-display text-lg font-semibold text-paper">DineReserve</span>
      </Link>
      <nav className="flex-1 space-y-1">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? "bg-ember-500 text-white" : "text-ink-300 hover:bg-ink-800 hover:text-paper"
              }`
            }
          >
            <link.icon size={17} />
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-6 space-y-1 border-t border-ink-800 pt-4">
        <div className="flex items-center gap-2.5 rounded-xl px-3 py-2">
          <Avatar name={user?.name} url={user?.avatar?.url} size={30} />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-paper">{user?.name}</p>
            <p className="text-xs text-ink-500">Administrator</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-300 hover:bg-ink-800 hover:text-ember-400"
        >
          <LogOut size={17} /> Log out
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-parchment md:flex">
      <aside className="hidden w-64 shrink-0 flex-col bg-ink-900 p-4 md:flex">{SidebarContent}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-ink-950/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative flex h-full w-64 flex-col bg-ink-900 p-4">{SidebarContent}</aside>
        </div>
      )}

      <div className="flex-1">
        <header className="flex h-16 items-center justify-between border-b border-ink-200 bg-white px-4 md:px-8">
          <button className="text-ink-700 md:hidden" onClick={() => setMobileOpen(true)}>
            <Menu size={22} />
          </button>
          <span className="hidden font-display text-lg font-semibold text-ink-900 md:block">
            Admin Console
          </span>
          <div className="flex items-center gap-3">
            <NotificationDropdown />
          </div>
        </header>
        <div className="p-4 md:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
