import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRightIcon, PlaneIcon } from "../ui/Icons";

interface Trip {
  id: number;
  trip_name: string;
  description: string;
  start_date: string;
  end_date: string;
}

function formatDateRange(start: string, end: string): string {
  try {
    const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
    const s = new Date(start);
    const e = new Date(end);
    const sameYear = s.getFullYear() === e.getFullYear();
    return `${s.toLocaleDateString(undefined, opts)} – ${e.toLocaleDateString(
      undefined,
      sameYear ? opts : { ...opts, year: "numeric" }
    )}, ${e.getFullYear()}`;
  } catch {
    return `${start} – ${end}`;
  }
}

function tripDurationDays(start: string, end: string): number {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (Number.isNaN(s) || Number.isNaN(e) || e < s) return 0;
  return Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1;
}

function isUpcoming(start: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(start) >= today;
}

// City-specific color gradients used as card accents
const TRIP_GRADIENTS = [
  "from-violet-500 to-purple-700",
  "from-sky-500 to-blue-700",
  "from-emerald-500 to-teal-700",
  "from-rose-500 to-pink-700",
  "from-amber-500 to-orange-600",
  "from-indigo-500 to-blue-700",
];

const TripCard: React.FC<{ trip: Trip; index: number }> = ({ trip, index }) => {
  const navigate = useNavigate();
  const days = tripDurationDays(trip.start_date, trip.end_date);
  const upcoming = isUpcoming(trip.start_date);
  const gradient = TRIP_GRADIENTS[index % TRIP_GRADIENTS.length];

  return (
    <div
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer group"
      onClick={() => navigate(`/builder?tripId=${trip.id}`)}
    >
      {/* Color accent header */}
      <div className={`h-2 bg-gradient-to-r ${gradient}`} />

      <div className="p-5">
        {/* Title row */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0`}>
              <PlaneIcon className="w-4 h-4 text-white" />
            </div>
            <h3 className="font-bold text-slate-800 leading-tight text-sm">{trip.trip_name}</h3>
          </div>
          {upcoming ? (
            <span className="shrink-0 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-full px-2 py-0.5">
              Upcoming
            </span>
          ) : (
            <span className="shrink-0 text-[10px] font-bold text-slate-500 bg-slate-100 rounded-full px-2 py-0.5">
              Past
            </span>
          )}
        </div>

        {/* Date + duration */}
        <p className="text-xs text-slate-500 mb-1">{formatDateRange(trip.start_date, trip.end_date)}</p>
        <p className="text-xs font-semibold text-primary-600 mb-3">
          {days} {days === 1 ? "day" : "days"}
        </p>

        {/* Description */}
        {trip.description && (
          <p className="text-xs text-slate-400 line-clamp-2 mb-3">{trip.description}</p>
        )}

        {/* CTA */}
        <button
          onClick={(e) => { e.stopPropagation(); navigate(`/builder?tripId=${trip.id}`); }}
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700 group-hover:gap-2 transition-all"
        >
          View itinerary
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default TripCard;
