import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/client";
import { getUser } from "../utils/auth";

interface Trip {
  id: number;
  user_id: number;
  trip_name: string;
  description: string;
  start_date: string;
  end_date: string;
}

interface Destination {
  city: string;
  country: string;
  tag: "Budget" | "Mid-range" | "Luxury";
  blurb: string;
  gradient: string;
}

const RECOMMENDED_DESTINATIONS: Destination[] = [
  {
    city: "Lisbon",
    country: "Portugal",
    tag: "Budget",
    blurb: "Pastel streets, custard tarts, and cheap trams to the coast.",
    gradient: "from-amber-400 to-rose-400",
  },
  {
    city: "Kyoto",
    country: "Japan",
    tag: "Mid-range",
    blurb: "Temples, bamboo groves, and the best seasonal food anywhere.",
    gradient: "from-rose-400 to-primary-500",
  },
  {
    city: "Bali",
    country: "Indonesia",
    tag: "Budget",
    blurb: "Rice terraces, surf towns, and villas that cost less than a hostel.",
    gradient: "from-emerald-400 to-teal-500",
  },
  {
    city: "Reykjavik",
    country: "Iceland",
    tag: "Luxury",
    blurb: "Glaciers, hot springs, and the northern lights on tap.",
    gradient: "from-sky-400 to-primary-600",
  },
  {
    city: "Cape Town",
    country: "South Africa",
    tag: "Mid-range",
    blurb: "Table Mountain, wine country, and coastline in every direction.",
    gradient: "from-orange-400 to-amber-500",
  },
  {
    city: "Buenos Aires",
    country: "Argentina",
    tag: "Budget",
    blurb: "Tango, steak, and a nightlife that starts after midnight.",
    gradient: "from-fuchsia-400 to-primary-500",
  },
];

const TAG_STYLES: Record<Destination["tag"], string> = {
  Budget: "bg-emerald-50 text-emerald-700",
  "Mid-range": "bg-amber-50 text-amber-700",
  Luxury: "bg-primary-50 text-primary-700",
};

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

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const user = getUser();

  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      navigate("/");
      return;
    }

    let cancelled = false;

    apiClient
      .get(`/trips/user/${user.id}`)
      .then((res) => {
        if (!cancelled) setTrips(res.data.trips ?? []);
      })
      .catch(() => {
        if (!cancelled) setError("Couldn't load your trips. Is the backend running?");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcoming = trips.filter((t) => new Date(t.start_date) >= today).length;
    const totalDays = trips.reduce((sum, t) => sum + tripDurationDays(t.start_date, t.end_date), 0);

    return {
      total: trips.length,
      upcoming,
      totalDays,
    };
  }, [trips]);

  if (!user) return null;

  const firstName = user.full_name.split(" ")[0];

  return (
    <div className="space-y-10 pb-4">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-800">
            Welcome back, {firstName} 👋
          </h1>
          <p className="text-slate-500 mt-1">Here's what's on your travel radar.</p>
        </div>
        <button
          onClick={() => navigate("/builder")}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-700 transition-colors self-start sm:self-auto"
        >
          <PlusIcon className="w-4 h-4" />
          Plan new trip
        </button>
      </div>

      {/* Stat / budget highlights row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={<SuitcaseIcon className="w-5 h-5" />}
          label="Trips planned"
          value={loading ? "—" : String(stats.total)}
          accent="text-primary-600 bg-primary-50"
        />
        <StatCard
          icon={<CalendarIcon className="w-5 h-5" />}
          label="Upcoming trips"
          value={loading ? "—" : String(stats.upcoming)}
          accent="text-emerald-600 bg-emerald-50"
        />
        <StatCard
          icon={<WalletIcon className="w-5 h-5" />}
          label="Days planned"
          value={loading ? "—" : String(stats.totalDays)}
          accent="text-amber-600 bg-amber-50"
          footnote="Add costs in the itinerary builder to see budget totals here."
        />
      </div>

      {/* My trips */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold text-slate-800">My trips</h2>
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-32 rounded-xl bg-white border border-slate-200 animate-pulse" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && trips.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
            <CompassIcon className="w-8 h-8 text-primary-400 mx-auto mb-3" />
            <p className="font-display font-semibold text-slate-700">No trips yet</p>
            <p className="text-sm text-slate-500 mt-1 mb-4">
              Start planning your first adventure — it takes less than a minute.
            </p>
            <button
              onClick={() => navigate("/builder")}
              className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
            >
              <PlusIcon className="w-4 h-4" />
              Plan your first trip
            </button>
          </div>
        )}

        {!loading && !error && trips.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} onView={() => navigate("/builder")} />
            ))}
          </div>
        )}
      </section>

      {/* Recommended destinations */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-800">Recommended for you</h2>
            <p className="text-sm text-slate-500">Popular picks to spark your next itinerary.</p>
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1">
          {RECOMMENDED_DESTINATIONS.map((dest) => (
            <DestinationCard key={dest.city} destination={dest} onExplore={() => navigate("/builder")} />
          ))}
        </div>
      </section>
    </div>
  );
};

/* ---------- sub-components ---------- */

const StatCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: string;
  footnote?: string;
}> = ({ icon, label, value, accent, footnote }) => (
  <div className="rounded-xl bg-white border border-slate-200 p-5">
    <div className="flex items-center gap-3">
      <span className={`w-10 h-10 rounded-lg flex items-center justify-center ${accent}`}>{icon}</span>
      <div>
        <p className="text-2xl font-bold text-slate-800 leading-none">{value}</p>
        <p className="text-xs text-slate-500 mt-1">{label}</p>
      </div>
    </div>
    {footnote && <p className="text-[11px] text-slate-400 mt-3 leading-snug">{footnote}</p>}
  </div>
);

const TripCard: React.FC<{ trip: Trip; onView: () => void }> = ({ trip, onView }) => {
  const days = tripDurationDays(trip.start_date, trip.end_date);
  return (
    <div className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col justify-between hover:shadow-sm transition-shadow">
      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-slate-800 leading-snug">{trip.trip_name}</h3>
          <span className="shrink-0 text-[11px] font-semibold text-primary-700 bg-primary-50 rounded-full px-2 py-0.5">
            {days} {days === 1 ? "day" : "days"}
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1">{formatDateRange(trip.start_date, trip.end_date)}</p>
        {trip.description && (
          <p className="text-sm text-slate-500 mt-2 line-clamp-2">{trip.description}</p>
        )}
      </div>
      <button
        onClick={onView}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 self-start"
      >
        View itinerary
        <ArrowRightIcon className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

const DestinationCard: React.FC<{ destination: Destination; onExplore: () => void }> = ({
  destination,
  onExplore,
}) => (
  <div className="w-56 shrink-0 rounded-xl bg-white border border-slate-200 overflow-hidden hover:shadow-sm transition-shadow">
    <div className={`h-24 bg-gradient-to-br ${destination.gradient} relative flex items-end p-3`}>
      <MapPinIcon className="w-5 h-5 text-white/90 absolute top-3 right-3" />
      <span className="text-white font-display font-semibold text-base drop-shadow-sm">
        {destination.city}
      </span>
    </div>
    <div className="p-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-slate-500">{destination.country}</span>
        <span className={`text-[10px] font-semibold rounded-full px-2 py-0.5 ${TAG_STYLES[destination.tag]}`}>
          {destination.tag}
        </span>
      </div>
      <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">{destination.blurb}</p>
      <button
        onClick={onExplore}
        className="text-xs font-semibold text-primary-600 hover:text-primary-700"
      >
        Add to a trip &rarr;
      </button>
    </div>
  </div>
);

/* ---------- icons ---------- */

const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const SuitcaseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="3.5" y="7.5" width="17" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" stroke="currentColor" strokeWidth="1.6" />
    <path d="M3.5 12h17" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const CalendarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="3.5" y="5.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M3.5 10h17M8 3.5v3M16 3.5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const WalletIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="6.5" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M16 12.5h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M3 9.5h18" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const CompassIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    <path d="M14.5 9.5 L11 11 L9.5 14.5 L13 13 Z" fill="currentColor" />
  </svg>
);

const MapPinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const ArrowRightIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M4 12h16M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default Dashboard;
