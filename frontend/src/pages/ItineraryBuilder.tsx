import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import apiClient from "../api/client";
import { getUser } from "../utils/auth";
import CreateTripForm from "../components/itinerary/CreateTripForm";
import StopCard from "../components/itinerary/StopCard";
import AddStopModal from "../components/itinerary/AddStopModal";
import AddActivityModal from "../components/itinerary/AddActivityModal";
import {
  PlusIcon,
  MapIcon,
  SpinnerIcon,
  ShareIcon,
  CopyIcon,
  WalletIcon,
} from "../components/ui/Icons";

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

interface Trip {
  id: number;
  trip_name: string;
  description: string;
  start_date: string;
  end_date: string;
  stops: Stop[];
}

const ItineraryBuilder: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const tripIdParam = searchParams.get("tripId");
  const user = getUser();

  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showStopModal, setShowStopModal] = useState(false);
  const [activityModalStop, setActivityModalStop] = useState<Stop | null>(null);
  const [shareCopied, setShareCopied] = useState(false);

  useEffect(() => {
    if (!user) { navigate("/"); return; }
    if (tripIdParam) fetchTrip(tripIdParam);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tripIdParam]);

  const fetchTrip = async (id: string) => {
    setLoading(true);
    try {
      const res = await apiClient.get(`/trips/${id}/itinerary`);
      setTrip(res.data.itinerary);
      setError(null);
    } catch {
      setError("Failed to load itinerary.");
    } finally {
      setLoading(false);
    }
  };

  const handleShare = () => {
    const url = `${window.location.origin}/share/${tripIdParam}`;
    navigator.clipboard.writeText(url).then(() => {
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2500);
    });
  };

  if (!user) return null;

  // No tripId — show create form
  if (!tripIdParam) {
    return <CreateTripForm onCreated={(id) => setSearchParams({ tripId: id.toString() })} />;
  }

  if (loading && !trip) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-500">
        <SpinnerIcon className="w-10 h-10 animate-spin mb-4 text-primary-500" />
        <p className="font-medium">Loading your journey...</p>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <MapIcon className="w-8 h-8 text-red-400" />
        </div>
        <p className="font-bold text-slate-700 mb-2">{error || "Trip not found."}</p>
        <button onClick={() => navigate("/dashboard")} className="text-primary-600 underline text-sm">
          Back to Dashboard
        </button>
      </div>
    );
  }

  // Budget breakdown by category
  const allActivities = trip.stops.flatMap((s) => s.activities);
  const totalCost = allActivities.reduce((sum, a) => sum + (a.estimated_cost || 0), 0);
  const byCategory = {
    Sightseeing: allActivities.filter((a) => a.category === "Sightseeing").reduce((s, a) => s + a.estimated_cost, 0),
    "Food & Drink": allActivities.filter((a) => a.category === "Food & Drink").reduce((s, a) => s + a.estimated_cost, 0),
    Transport: allActivities.filter((a) => a.category === "Transport").reduce((s, a) => s + a.estimated_cost, 0),
    Accommodation: allActivities.filter((a) => a.category === "Accommodation").reduce((s, a) => s + a.estimated_cost, 0),
    Other: allActivities.filter((a) => !["Sightseeing", "Food & Drink", "Transport", "Accommodation"].includes(a.category)).reduce((s, a) => s + a.estimated_cost, 0),
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Trip Header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Gradient accent */}
        <div className="h-1.5 bg-gradient-to-r from-orange-500 via-white to-emerald-500" />
        <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight truncate">
              {trip.trip_name}
            </h1>
            <p className="text-slate-500 mt-1.5 text-sm">
              {new Date(trip.start_date).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}
              {" "}—{" "}
              {new Date(trip.end_date).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}
            </p>
            {trip.description && (
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">{trip.description}</p>
            )}
          </div>

          <div className="flex flex-col sm:items-end gap-3 shrink-0">
            {/* Total budget */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-5 py-3 text-center">
              <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Total Budget</p>
              <p className="text-3xl font-bold text-emerald-600 mt-0.5">₹{totalCost.toFixed(0)}</p>
            </div>

            {/* Share button */}
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50 transition-all"
            >
              {shareCopied ? (
                <><CopyIcon className="w-4 h-4 text-emerald-500" /><span className="text-emerald-600">Link copied!</span></>
              ) : (
                <><ShareIcon className="w-4 h-4" />Share Itinerary</>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Stops section header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Itinerary Stops</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {trip.stops.length === 0 ? "No destinations added yet." : `${trip.stops.length} ${trip.stops.length === 1 ? "destination" : "destinations"}`}
          </p>
        </div>
        <button
          onClick={() => setShowStopModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors shadow-sm"
        >
          <PlusIcon className="w-4 h-4" />
          Add Destination
        </button>
      </div>

      {/* Empty state */}
      {trip.stops.length === 0 && (
        <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 px-6 py-16 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <MapIcon className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-base font-bold text-slate-700 mb-1">No stops added yet</h3>
          <p className="text-sm text-slate-500 mb-5">Where are you heading first? Add a city to start planning.</p>
          <button
            onClick={() => setShowStopModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
          >
            <PlusIcon className="w-4 h-4" />
            Add your first destination
          </button>
        </div>
      )}

      {/* Stop Cards */}
      {trip.stops.length > 0 && (
        <div className="space-y-5">
          {trip.stops.map((stop, index) => (
            <StopCard
              key={stop.id}
              stop={stop}
              index={index}
              onAddActivity={() => setActivityModalStop(stop)}
            />
          ))}
        </div>
      )}

      {/* Budget Breakdown Panel */}
      {allActivities.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center">
              <WalletIcon className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Budget Breakdown</h3>
              <p className="text-xs text-slate-400">Cost breakdown by activity category</p>
            </div>
          </div>

          <div className="space-y-3">
            {Object.entries(byCategory).map(([cat, amount]) => {
              if (amount === 0) return null;
              const pct = totalCost > 0 ? (amount / totalCost) * 100 : 0;
              const colors: Record<string, string> = {
                Sightseeing: "bg-indigo-500",
                "Food & Drink": "bg-orange-500",
                Transport: "bg-sky-500",
                Accommodation: "bg-emerald-500",
                Other: "bg-slate-400",
              };
              return (
                <div key={cat}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-slate-700">{cat}</span>
                    <span className="text-sm font-bold text-slate-800">₹{amount.toFixed(0)}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${colors[cat] ?? "bg-primary-500"} transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-center">
            <span className="text-sm font-bold text-slate-700">Total Estimated Cost</span>
            <span className="text-xl font-bold text-emerald-600">₹{totalCost.toFixed(0)}</span>
          </div>
        </div>
      )}

      {/* Modals */}
      {showStopModal && (
        <AddStopModal
          trip={trip}
          onClose={() => setShowStopModal(false)}
          onAdded={() => fetchTrip(tripIdParam!)}
        />
      )}
      {activityModalStop && (
        <AddActivityModal
          stopId={activityModalStop.id}
          stopCity={activityModalStop.city_name}
          onClose={() => setActivityModalStop(null)}
          onAdded={() => fetchTrip(tripIdParam!)}
        />
      )}
    </div>
  );
};

export default ItineraryBuilder;
