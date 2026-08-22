import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/client";
import { getUser } from "../utils/auth";
import StatsRow from "../components/dashboard/StatsRow";
import TripCard from "../components/dashboard/TripCard";
import DestinationCard, { RECOMMENDED_DESTINATIONS } from "../components/dashboard/DestinationCard";
import { 
  PlusIcon, 
  CompassIcon, 
  ArrowRightIcon, 
  MapPinIcon,
  TrophyIcon,
  LeafIcon,
  MountainIcon,
  MapIcon
} from "../components/ui/Icons";

interface Trip {
  id: number;
  user_id: number;
  trip_name: string;
  description: string;
  start_date: string;
  end_date: string;
}

function tripDurationDays(start: string, end: string): number {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (Number.isNaN(s) || Number.isNaN(e) || e < s) return 0;
  return Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1;
}

// Featured large showcase cards for "Explore India" section
const FEATURED_INDIA = [
  {
    title: "Golden Triangle",
    subtitle: "Delhi · Agra · Jaipur",
    desc: "India's most iconic circuit — the Taj Mahal, Amber Fort, and the bustling streets of Old Delhi.",
    imageUrl: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=85&auto=format&fit=crop",
    duration: "7–10 days",
    badgeIcon: <TrophyIcon className="w-3 h-3" />,
    badgeText: "Most Popular",
    badgeColor: "bg-amber-400 text-amber-900",
  },
  {
    title: "Kerala Backwaters",
    subtitle: "Kochi · Munnar · Alleppey",
    desc: "Drift through emerald waterways on a houseboat, sip fresh coconut water, and experience Ayurveda.",
    imageUrl: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=85&auto=format&fit=crop",
    duration: "6–8 days",
    badgeIcon: <LeafIcon className="w-3 h-3" />,
    badgeText: "Nature Escape",
    badgeColor: "bg-emerald-400 text-emerald-900",
  },
  {
    title: "Himalayan Adventure",
    subtitle: "Manali · Leh · Nubra Valley",
    desc: "Epic mountain passes, Buddhist monasteries, and a star-studded sky at 14,000 feet.",
    imageUrl: "https://images.unsplash.com/photo-1562571921-0783caa7254a?w=800&q=85&auto=format&fit=crop",
    duration: "10–14 days",
    badgeIcon: <MountainIcon className="w-3 h-3" />,
    badgeText: "Adventure",
    badgeColor: "bg-sky-400 text-sky-900",
  },
];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const user = getUser();

  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) { navigate("/"); return; }
    let cancelled = false;
    apiClient
      .get(`/trips/user/${user.id}`)
      .then((res) => { if (!cancelled) setTrips(res.data.trips ?? []); })
      .catch(() => { if (!cancelled) setError("Couldn't load your trips. Is the backend running?"); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const upcoming = trips.filter((t) => new Date(t.start_date) >= today).length;
    const totalDays = trips.reduce((sum, t) => sum + tripDurationDays(t.start_date, t.end_date), 0);
    return { total: trips.length, upcoming, totalDays };
  }, [trips]);

  if (!user) return null;
  const firstName = user.full_name.split(" ")[0];

  return (
    <div className="space-y-8 pb-8">

      {/* ── Hero Welcome Banner ── */}
      <div className="relative rounded-3xl overflow-hidden h-52 sm:h-64">
        {/* Full-bleed India travel photo */}
        <img
          src="/assets/hero-bg.jpg"
          alt="GlobeTrotter Destinations"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Rich gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/50 to-transparent" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <MapIcon className="w-4 h-4 text-amber-400" />
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">
              Explore Incredible India
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight drop-shadow">
                Namaste, {firstName}!
              </h1>
              <p className="text-white/75 text-sm mt-1">
                {stats.total === 0
                  ? "Ready to discover India? Plan your first trip below."
                  : `You have ${stats.upcoming} upcoming ${stats.upcoming === 1 ? "trip" : "trips"} on the horizon.`}
              </p>
            </div>
            <button
              onClick={() => navigate("/builder")}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-3 bg-amber-400 hover:bg-amber-300 text-amber-900 rounded-xl text-sm font-extrabold shadow-lg transition-all hover:shadow-xl shrink-0"
            >
              <PlusIcon className="w-4 h-4" />
              Plan a Trip
            </button>
          </div>
        </div>
      </div>

      {/* ── Stats Row ── */}
      <StatsRow loading={loading} total={stats.total} upcoming={stats.upcoming} totalDays={stats.totalDays} />

      {/* ── My Trips ── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">My Trips</h2>
            <p className="text-xs text-slate-400 mt-0.5">Your planned adventures</p>
          </div>
          {trips.length > 0 && (
            <button
              onClick={() => navigate("/builder")}
              className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 hover:text-primary-700"
            >
              <PlusIcon className="w-3.5 h-3.5" /> New trip
            </button>
          )}
        </div>

        {/* Skeletons while loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-40 rounded-2xl bg-slate-100 animate-pulse" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && trips.length === 0 && (
          <div className="relative rounded-2xl border-2 border-dashed border-slate-200 bg-white overflow-hidden">
            {/* Faint background image */}
            <img
              src="https://images.unsplash.com/photo-1477587458883-47145ed6979c?w=800&q=40&auto=format&fit=crop"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-5"
            />
            <div className="relative px-6 py-14 text-center">
              <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CompassIcon className="w-7 h-7 text-primary-400" />
              </div>
              <p className="font-bold text-slate-700 mb-1">No trips yet</p>
              <p className="text-sm text-slate-500 mb-5">
                Start with a weekend in Goa, or a grand Rajasthan circuit — it takes less than a minute.
              </p>
              <button
                onClick={() => navigate("/builder")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-bold hover:bg-primary-700 transition-colors shadow-sm"
              >
                <PlusIcon className="w-4 h-4" />
                Plan your first trip
              </button>
            </div>
          </div>
        )}

        {!loading && !error && trips.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trips.map((trip, i) => (
              <TripCard key={trip.id} trip={trip} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* ── Explore India — Featured Large Cards ── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Explore Incredible India</h2>
            <p className="text-xs text-slate-400 mt-0.5">Curated multi-city itinerary ideas to inspire you</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURED_INDIA.map((feat) => (
            <div
              key={feat.title}
              onClick={() => navigate("/builder")}
              className="relative rounded-2xl overflow-hidden h-52 cursor-pointer group"
            >
              <img
                src={feat.imageUrl}
                alt={feat.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              {/* Dark gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-between p-4">
                <span className={`self-start inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full ${feat.badgeColor}`}>
                  {feat.badgeIcon} {feat.badgeText}
                </span>
                <div>
                  <p className="text-white font-extrabold text-lg leading-tight drop-shadow">{feat.title}</p>
                  <div className="flex items-center gap-1.5 mt-1 mb-2">
                    <MapPinIcon className="w-3 h-3 text-white/70" />
                    <p className="text-white/70 text-xs">{feat.subtitle}</p>
                    <span className="text-white/40 text-xs">·</span>
                    <p className="text-white/70 text-xs">{feat.duration}</p>
                  </div>
                  <p className="text-white/70 text-xs leading-relaxed line-clamp-2">{feat.desc}</p>
                  <button className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-white bg-white/20 hover:bg-white/30 backdrop-blur-sm px-3 py-1.5 rounded-lg transition-all">
                    Plan this route <ArrowRightIcon className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Discover Indian Destinations Carousel ── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Top Destinations</h2>
            <p className="text-xs text-slate-400 mt-0.5">Add any city to your next itinerary</p>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-3 -mx-1 px-1 scrollbar-hide">
          {RECOMMENDED_DESTINATIONS.map((dest) => (
            <DestinationCard key={dest.city} destination={dest} />
          ))}
        </div>
      </section>

    </div>
  );
};

export default Dashboard;
