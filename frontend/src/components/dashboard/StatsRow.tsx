import React from "react";
import StatCard from "../ui/StatCard";
import { SuitcaseIcon, CalendarIcon, WalletIcon } from "../ui/Icons";

interface StatsRowProps {
  loading: boolean;
  total: number;
  upcoming: number;
  totalDays: number;
}

const StatsRow: React.FC<StatsRowProps> = ({ loading, total, upcoming, totalDays }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
    <StatCard
      icon={<SuitcaseIcon className="w-5 h-5" />}
      label="Trips planned"
      value={loading ? "—" : String(total)}
      accentBg="bg-primary-50"
      accentText="text-primary-600"
    />
    <StatCard
      icon={<CalendarIcon className="w-5 h-5" />}
      label="Upcoming trips"
      value={loading ? "—" : String(upcoming)}
      accentBg="bg-emerald-50"
      accentText="text-emerald-600"
    />
    <StatCard
      icon={<WalletIcon className="w-5 h-5" />}
      label="Total days planned"
      value={loading ? "—" : String(totalDays)}
      accentBg="bg-amber-50"
      accentText="text-amber-600"
      footnote="Add activities in the itinerary builder to track budget per stop."
    />
  </div>
);

export default StatsRow;
