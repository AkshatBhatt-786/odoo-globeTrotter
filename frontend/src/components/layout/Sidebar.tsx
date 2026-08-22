import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  GlobeIcon,
  DashboardIcon,
  PlusIcon,
  UserIcon,
  LogOutIcon,
  MapPinIcon,
} from "../ui/Icons";
import { clearUser, getUser } from "../../utils/auth";

interface NavItem {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    to: "/dashboard",
    icon: <DashboardIcon className="w-5 h-5" />,
    label: "Dashboard",
  },
  {
    to: "/builder",
    icon: <PlusIcon className="w-5 h-5" />,
    label: "Plan a Trip",
  },
  { to: "/profile", icon: <UserIcon className="w-5 h-5" />, label: "Profile" },
];

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    clearUser();
    navigate("/");
  };

  const avatarInitial = user?.full_name?.charAt(0)?.toUpperCase() ?? "?";

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-200 z-40 flex flex-col transition-transform duration-300 shadow-xl
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:shadow-none`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100">
          <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center shrink-0">
            <GlobeIcon className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-base font-extrabold tracking-tight">
              <span className="text-primary-600">Globe</span>
              <span className="text-slate-800">Trotter</span>
            </span>
            <p className="text-[10px] text-slate-400 font-medium flex items-center gap-1 mt-0.5">
              <MapPinIcon className="w-3 h-3 text-primary-500" />
              Explore Incredible India
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-3 mb-3">
            Navigation
          </p>
          {NAV_ITEMS.map((item) => {
            const isActive =
              location.pathname === item.to ||
              (item.to === "/builder" &&
                location.pathname.startsWith("/builder"));
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all group
                  ${
                    isActive
                      ? "bg-primary-600 text-white shadow-sm shadow-primary-200"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-800"
                  }`}
              >
                <span
                  className={
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-slate-600"
                  }
                >
                  {item.icon}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User + Logout */}
        <div className="px-3 py-4 border-t border-slate-100">
          {user && (
            <div className="flex items-center gap-3 px-3 py-2 mb-2">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold text-sm shrink-0">
                {avatarInitial}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-slate-800 truncate">
                  {user.full_name}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {user.email}
                </p>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOutIcon className="w-5 h-5" />
            Log out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
