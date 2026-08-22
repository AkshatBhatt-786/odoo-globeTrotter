import React from "react";
import { MapPinIcon, PlusIcon, FoodIcon, TransportIcon, HotelIcon, ActivityDefaultIcon } from "../ui/Icons";

interface Activity {
  id: number;
  activity_name: string;
  category: string;
  estimated_cost: number;
  scheduled_time: string;
}

interface Stop {
  id: number;
  city_name: string;
  arrival_date: string;
  departure_date: string;
  activities: Activity[];
}

interface StopCardProps {
  stop: Stop;
  index: number;
  onAddActivity: () => void;
}

function formatDate(d: string): string {
  try {
    return new Date(d).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  } catch {
    return d;
  }
}

function daysCount(arrival: string, departure: string): number {
  const a = new Date(arrival).getTime();
  const b = new Date(departure).getTime();
  if (Number.isNaN(a) || Number.isNaN(b) || b < a) return 1;
  return Math.round((b - a) / (1000 * 60 * 60 * 24)) + 1;
}

function getCategoryIcon(category: string) {
  switch (category) {
    case "Food & Drink": return <FoodIcon className="w-4 h-4" />;
    case "Transport": return <TransportIcon className="w-4 h-4" />;
    case "Accommodation": return <HotelIcon className="w-4 h-4" />;
    default: return <ActivityDefaultIcon className="w-4 h-4" />;
  }
}

function getCategoryColor(category: string): string {
  switch (category) {
    case "Food & Drink": return "bg-orange-50 text-orange-500";
    case "Transport": return "bg-sky-50 text-sky-500";
    case "Accommodation": return "bg-emerald-50 text-emerald-500";
    case "Sightseeing": return "bg-indigo-50 text-indigo-500";
    default: return "bg-slate-50 text-slate-400";
  }
}

const STOP_GRADIENTS = [
  "from-violet-500 to-purple-600",
  "from-sky-500 to-blue-600",
  "from-emerald-500 to-teal-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-500",
  "from-indigo-500 to-blue-700",
];

const StopCard: React.FC<StopCardProps> = ({ stop, index, onAddActivity }) => {
  const stopCost = stop.activities.reduce((sum, a) => sum + (a.estimated_cost || 0), 0);
  const days = daysCount(stop.arrival_date, stop.departure_date);
  const gradient = STOP_GRADIENTS[index % STOP_GRADIENTS.length];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Stop Header Banner */}
      <div className={`bg-gradient-to-r ${gradient} px-6 py-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm backdrop-blur-sm">
              {index + 1}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <MapPinIcon className="w-4 h-4 text-white/90" />
                <h3 className="text-lg font-bold text-white">{stop.city_name}</h3>
              </div>
              <p className="text-white/80 text-xs mt-0.5">
                {formatDate(stop.arrival_date)} → {formatDate(stop.departure_date)}
                {" · "}{days} {days === 1 ? "day" : "days"}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-white/70 text-[10px] font-bold uppercase tracking-wider">Stop Budget</p>
            <p className="text-white text-xl font-bold">₹{stopCost.toFixed(0)}</p>
          </div>
        </div>
      </div>

      {/* Activities */}
      <div className="p-5">
        {stop.activities.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <ActivityDefaultIcon className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="text-sm">No activities planned for {stop.city_name} yet.</p>
            <p className="text-xs mt-1 text-slate-300">Click below to add your first one.</p>
          </div>
        ) : (
          <div className="space-y-2 mb-4">
            {stop.activities.map((act) => (
              <div
                key={act.id}
                className="flex items-center gap-4 p-3 rounded-xl border border-transparent hover:border-slate-200 hover:bg-slate-50 transition-all"
              >
                {/* Category Icon */}
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${getCategoryColor(act.category)}`}>
                  {getCategoryIcon(act.category)}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 text-sm truncate">{act.activity_name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 rounded-full px-2 py-0.5">
                      {act.category}
                    </span>
                    {act.scheduled_time && (
                      <span className="text-[10px] text-slate-400">
                        {new Date(act.scheduled_time).toLocaleString(undefined, {
                          month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
                        })}
                      </span>
                    )}
                  </div>
                </div>

                {/* Cost */}
                <span className="text-sm font-bold text-slate-700 shrink-0">
                  ₹{act.estimated_cost.toFixed(0)}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Add Activity Button */}
        <button
          onClick={onAddActivity}
          className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-sm font-semibold text-slate-400 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50 transition-all flex items-center justify-center gap-2"
        >
          <PlusIcon className="w-4 h-4" />
          Add Activity to {stop.city_name}
        </button>
      </div>
    </div>
  );
};

export default StopCard;
