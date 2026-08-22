import React from "react";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  accentBg: string;
  accentText: string;
  footnote?: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, accentBg, accentText, footnote }) => (
  <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
    <div className="flex items-center gap-3">
      <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${accentBg} ${accentText} shrink-0`}>
        {icon}
      </span>
      <div>
        <p className="text-2xl font-bold text-slate-800 leading-none">{value}</p>
        <p className="text-xs text-slate-500 mt-1 font-medium">{label}</p>
      </div>
    </div>
    {footnote && (
      <p className="text-[11px] text-slate-400 mt-3 leading-snug">{footnote}</p>
    )}
  </div>
);

export default StatCard;
