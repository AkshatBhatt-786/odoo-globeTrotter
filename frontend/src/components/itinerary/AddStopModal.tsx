import React from "react";
import Modal from "../ui/Modal";
import { CalendarIcon } from "../ui/Icons";
import apiClient from "../../api/client";

interface Trip {
  id: number;
  start_date: string;
  stops: { id: number }[];
}

interface AddStopModalProps {
  trip: Trip;
  onClose: () => void;
  onAdded: () => void;
}

const AddStopModal: React.FC<AddStopModalProps> = ({ trip, onClose, onAdded }) => {
  const [city, setCity] = React.useState("");
  const [start, setStart] = React.useState(trip.start_date);
  const [end, setEnd] = React.useState(trip.start_date);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return setError("City name is required.");
    if (new Date(end) < new Date(start)) return setError("Departure must be on or after arrival.");
    setLoading(true);
    setError("");
    try {
      await apiClient.post(`/trips/${trip.id}/stops`, {
        city_name: city.trim(),
        arrival_date: start,
        departure_date: end,
        display_order: trip.stops.length + 1,
      });
      onAdded();
      onClose();
    } catch {
      setError("Failed to add stop. Please try again.");
      setLoading(false);
    }
  };

  return (
    <Modal title="Add a Destination" onClose={onClose}>
      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </div>
      )}
      <form onSubmit={submit} className="space-y-4">
        {/* City name */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
            City Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            autoFocus
            className="w-full border border-slate-200 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-400 transition-shadow"
            placeholder="e.g. Mumbai, Goa, Kerala, Manali..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </div>

        {/* Date range */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
              Arrival
            </label>
            <div className="relative">
              <CalendarIcon className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="date"
                className="w-full border border-slate-200 rounded-xl pl-8 pr-2 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary-200"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
              Departure
            </label>
            <div className="relative">
              <CalendarIcon className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="date"
                className="w-full border border-slate-200 rounded-xl pl-8 pr-2 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary-200"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 py-2.5 rounded-xl font-semibold text-white bg-primary-600 hover:bg-primary-700 transition-colors text-sm disabled:opacity-60"
          >
            {loading ? "Adding..." : "Add Stop"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddStopModal;
