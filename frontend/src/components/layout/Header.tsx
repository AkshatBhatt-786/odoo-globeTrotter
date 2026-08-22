import React from "react";
import { useLocation } from "react-router-dom";
import { MenuIcon } from "../ui/Icons";
import { getUser } from "../../utils/auth";

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": { title: "Dashboard", subtitle: "Your travel hub" },
  "/builder": { title: "Plan a Trip", subtitle: "Build your perfect itinerary" },
  "/trips": { title: "My Trips", subtitle: "All your adventures" },
  "/profile": { title: "Profile & Settings", subtitle: "Manage your account" },
};

interface HeaderProps {
  onMenuToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const location = useLocation();
  const user = getUser();
  const pageInfo = PAGE_TITLES[location.pathname] ?? { title: "GlobeTrotter", subtitle: "" };
  const avatarInitial = user?.full_name?.charAt(0)?.toUpperCase() ?? "?";

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-20">
      {/* Left: Hamburger + Page title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
          aria-label="Toggle menu"
        >
          <MenuIcon className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base font-bold text-slate-800 leading-tight">{pageInfo.title}</h1>
          {pageInfo.subtitle && (
            <p className="text-xs text-slate-400 leading-tight hidden sm:block">{pageInfo.subtitle}</p>
          )}
        </div>
      </div>

      {/* Right: User avatar */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600">
          <span className="font-medium">Hi, {user?.full_name?.split(" ")[0] ?? "Traveler"}</span>
        </div>
        <div className="w-9 h-9 bg-gradient-to-br from-primary-400 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm cursor-pointer">
          {avatarInitial}
        </div>
      </div>
    </header>
  );
};

export default Header;
