import React from "react";
import { useNavigate } from "react-router-dom";
import { getUser, clearUser } from "../utils/auth";
import { UserIcon, MailIcon, LogOutIcon, SuitcaseIcon, CalendarIcon } from "../components/ui/Icons";

const Profile: React.FC = () => {
  const user = getUser();
  const navigate = useNavigate();

  if (!user) {
    navigate("/");
    return null;
  }

  const handleLogout = () => {
    clearUser();
    navigate("/");
  };

  const avatarInitial = user.full_name.charAt(0).toUpperCase();

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-6">
      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Cover gradient */}
        <div className="h-24 bg-gradient-to-br from-primary-500 via-violet-600 to-purple-700" />

        {/* Avatar + Name */}
        <div className="px-6 pb-6">
          <div className="-mt-10 mb-4 flex items-end justify-between">
            <div className="w-20 h-20 bg-white border-4 border-white rounded-2xl flex items-center justify-center text-primary-700 text-3xl font-bold shadow-lg bg-gradient-to-br from-primary-100 to-violet-100">
              {avatarInitial}
            </div>
            <button
              type="button"
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm shadow-sm transition-colors"
              onClick={() => {}}
            >
              Edit Profile
            </button>
          </div>
          <h2 className="text-xl font-bold text-slate-800">{user.full_name}</h2>
          <p className="text-slate-500 text-sm flex items-center gap-1.5 mt-1">
            <MailIcon className="w-4 h-4" />
            {user.email}
          </p>
        </div>
      </div>

      {/* Account Information */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h3 className="text-base font-bold text-slate-800 mb-5 flex items-center gap-2">
          <UserIcon className="w-5 h-5 text-primary-500" />
          Account Information
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">
              Full Name
            </label>
            <input
              type="text"
              className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-700 bg-slate-50 outline-none cursor-not-allowed"
              defaultValue={user.full_name}
              disabled
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">
              Email Address
            </label>
            <input
              type="email"
              className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-700 bg-slate-50 outline-none cursor-not-allowed"
              defaultValue={user.email}
              disabled
            />
          </div>
        </div>
      </div>

      {/* Travel Preferences (display-only as per problem statement) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
          <SuitcaseIcon className="w-5 h-5 text-primary-500" />
          Travel Preferences
        </h3>
        <p className="text-sm text-slate-500 mb-4">
          Manage your travel style and saved destinations here.
        </p>
        <div className="grid grid-cols-2 gap-3">
          {["Adventure", "Cultural", "Relaxation", "Food & Cuisine"].map((pref) => (
            <div
              key={pref}
              className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-600 font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-primary-400 shrink-0" />
              {pref}
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-3">
          Preference editing coming in a future update.
        </p>
      </div>

      {/* Privacy & Account */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h3 className="text-base font-bold text-slate-800 mb-2 flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-slate-400" />
          Session
        </h3>
        <p className="text-sm text-slate-500 mb-4">
          Logging out will clear your session. You can log back in at any time.
        </p>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-red-200 text-red-600 hover:bg-red-50 font-semibold rounded-xl transition-colors text-sm"
        >
          <LogOutIcon className="w-4 h-4" />
          Log out
        </button>
      </div>
    </div>
  );
};

export default Profile;
