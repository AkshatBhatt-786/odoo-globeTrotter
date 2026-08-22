import React from "react";

interface BadgeProps {
  label: string;
  variant?: "default" | "budget" | "midrange" | "luxury" | "primary" | "success" | "warning";
  size?: "sm" | "xs";
}

const VARIANT_STYLES: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-slate-100 text-slate-600",
  primary: "bg-primary-50 text-primary-700",
  budget: "bg-emerald-50 text-emerald-700",
  midrange: "bg-amber-50 text-amber-700",
  luxury: "bg-purple-50 text-purple-700",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-orange-50 text-orange-700",
};

const Badge: React.FC<BadgeProps> = ({ label, variant = "default", size = "sm" }) => (
  <span
    className={`inline-flex items-center font-semibold rounded-full ${
      size === "xs" ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1"
    } ${VARIANT_STYLES[variant]}`}
  >
    {label}
  </span>
);

export default Badge;
