import React, { useState } from "react";
import Modal from "../ui/Modal";
import apiClient from "../../api/client";
import { FoodIcon, TransportIcon, HotelIcon, ActivityDefaultIcon } from "../ui/Icons";

interface AddActivityModalProps {
  stopId: number;
  stopCity: string;
  onClose: () => void;
  onAdded: () => void;
}

const CATEGORIES = [
  { value: "Sightseeing", icon: <ActivityDefaultIcon className="w-4 h-4" />, color: "text-indigo-500 bg-indigo-50" },
  { value: "Food & Drink", icon: <FoodIcon className="w-4 h-4" />, color: "text-orange-500 bg-orange-50" },
  { value: "Transport", icon: <TransportIcon className="w-4 h-4" />, color: "text-sky-500 bg-sky-50" },
  { value: "Accommodation", icon: <HotelIcon className="w-4 h-4" />, color: "text-emerald-500 bg-emerald-50" },
  { value: "Other", icon: <ActivityDefaultIcon className="w-4 h-4" />, color: "text-slate-500 bg-slate-50" },
];

const AddActivityModal: React.FC<AddActivityModalProps> = ({ stopId, stopCity, onClose, onAdded }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Sightseeing");
  const [cost, setCost] = useState("0");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Activity name is required.");
    setLoading(true);
    setError("");
    try {
      await apiClient.post(`/trips/stops/${stopId}/activities`, {
        activity_name: name.trim(),
        category,
        estimated_cost: parseFloat(cost) || 0,
        scheduled_time: time,
      });
      onAdded();
      onClose();
    } catch {
      setError("Failed to add activity. Please try again.");
      setLoading(false);
    }
  };

  return (
    <Modal title={`Add Activity — ${stopCity}`} onClose={onClose}>
      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </div>
      )}
      <form onSubmit={submit} className="space-y-4">
        {/* Activity Name */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
            Activity Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            autoFocus
            className="w-full border border-slate-200 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-400 transition-shadow"
            placeholder="e.g. Eiffel Tower, Ramen dinner, Train to Osaka..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Category Selector — pill style */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-2 uppercase tracking-wide">
            Category
          </label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategory(cat.value)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all
                  ${category === cat.value
                    ? "border-primary-400 bg-primary-50 text-primary-700"
                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
              >
                <span className={category === cat.value ? "text-primary-600" : cat.color.split(" ")[0]}>
                  {cat.icon}
                </span>
                {cat.value}
              </button>
            ))}
          </div>
        </div>

        {/* Cost + Time */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
              Est. Cost (₹)
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              className="w-full border border-slate-200 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-primary-200"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
              Scheduled Time
            </label>
            <input
              type="datetime-local"
              className="w-full border border-slate-200 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-primary-200"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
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
            {loading ? "Saving..." : "Save Activity"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddActivityModal;
