import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../../api/client";
import { getUser } from "../../utils/auth";
import { PlaneIcon, CalendarIcon } from "../ui/Icons";

interface CreateTripFormProps {
  onCreated: (tripId: number) => void;
}

const CreateTripForm: React.FC<CreateTripFormProps> = ({ onCreated }) => {
  const user = getUser();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", desc: "", start: "", end: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.start || !form.end) {
      return setError("Please fill all required fields.");
    }
    if (new Date(form.end) < new Date(form.start)) {
      return setError("End date must be on or after the start date.");
    }
    setLoading(true);
    setError("");
    try {
      const res = await apiClient.post("/trips/create", {
        user_id: user?.id,
        trip_name: form.name,
        description: form.desc,
        start_date: form.start,
        end_date: form.end,
      });
      onCreated(res.data.trip_id);
    } catch {
      setError("Failed to create trip. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      {/* Hero header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <PlaneIcon className="w-8 h-8 text-primary-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Start a new trip</h2>
        <p className="text-slate-500 mt-1.5 text-sm">
          Give your journey a name and choose your travel dates to begin.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span className="shrink-0">⚠</span>
            {error}
          </div>
        )}

        <form onSubmit={submit} className="space-y-5">
          {/* Trip Name */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
              Trip Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-primary-200 focus:border-primary-400 outline-none transition-shadow"
              placeholder="e.g. Rajasthan Heritage Tour, Goa Beach Trip..."
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
              Description
            </label>
            <textarea
              className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-primary-200 focus:border-primary-400 outline-none transition-shadow h-24 resize-none"
              placeholder="A quick description of your adventure..."
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                Start Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <CalendarIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  className="w-full border border-slate-200 rounded-xl pl-9 pr-3 py-3 text-sm focus:ring-2 focus:ring-primary-200 focus:border-primary-400 outline-none"
                  value={form.start}
                  onChange={(e) => setForm({ ...form, start: e.target.value })}
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                End Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <CalendarIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  className="w-full border border-slate-200 rounded-xl pl-9 pr-3 py-3 text-sm focus:ring-2 focus:ring-primary-200 focus:border-primary-400 outline-none"
                  value={form.end}
                  onChange={(e) => setForm({ ...form, end: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="flex-1 py-3 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 rounded-xl font-semibold text-white bg-primary-600 hover:bg-primary-700 transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
            >
              {loading ? "Creating..." : "Create Trip →"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTripForm;
