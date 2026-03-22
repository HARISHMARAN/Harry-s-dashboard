"use client";

import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  color?: "blue" | "emerald" | "violet" | "amber";
}

const colorMap = {
  blue: "bg-blue-50 text-blue-600",
  emerald: "bg-emerald-50 text-emerald-600",
  violet: "bg-violet-50 text-violet-600",
  amber: "bg-amber-50 text-amber-600",
};

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color = "blue",
}: StatCardProps) {
  const positive = change !== undefined && change >= 0;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500 font-medium">{title}</p>
        <span className={`w-9 h-9 rounded-lg flex items-center justify-center ${colorMap[color]}`}>
          <Icon size={18} />
        </span>
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        {change !== undefined && (
          <p
            className={`text-xs flex items-center gap-1 mt-1 ${
              positive ? "text-emerald-600" : "text-red-500"
            }`}
          >
            {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(change)}% vs last month
          </p>
        )}
      </div>
    </div>
  );
}
