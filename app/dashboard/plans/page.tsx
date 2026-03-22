"use client";

import { MapPin, Calendar, Clock } from "lucide-react";
import Header from "@/components/Header";

const plans = [
  {
    id: 1,
    title: "10 Days in Japan",
    user: "Liam Chen",
    destinations: ["Tokyo", "Kyoto", "Osaka"],
    duration: "10 days",
    created: "Mar 20, 2025",
    status: "Complete",
  },
  {
    id: 2,
    title: "Weekend in Barcelona",
    user: "Sofia Moreno",
    destinations: ["Barcelona"],
    duration: "3 days",
    created: "Mar 19, 2025",
    status: "Draft",
  },
  {
    id: 3,
    title: "Southeast Asia Backpacking",
    user: "Priya Sharma",
    destinations: ["Thailand", "Vietnam", "Cambodia"],
    duration: "21 days",
    created: "Mar 18, 2025",
    status: "Complete",
  },
  {
    id: 4,
    title: "Road Trip Through Scotland",
    user: "James Okafor",
    destinations: ["Edinburgh", "Highlands", "Inverness"],
    duration: "7 days",
    created: "Mar 17, 2025",
    status: "Complete",
  },
  {
    id: 5,
    title: "Amalfi Coast Retreat",
    user: "Marco Ricci",
    destinations: ["Positano", "Ravello", "Naples"],
    duration: "5 days",
    created: "Mar 15, 2025",
    status: "Draft",
  },
];

export default function PlansPage() {
  return (
    <>
      <Header title="Travel Plans" subtitle={`${plans.length} plans generated`} />
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-4 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-slate-800">{plan.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">by {plan.user}</p>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${
                    plan.status === "Complete"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {plan.status}
                </span>
              </div>

              <div className="space-y-2 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <MapPin size={13} className="text-slate-400" />
                  {plan.destinations.join(" → ")}
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={13} className="text-slate-400" />
                  {plan.duration}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={13} className="text-slate-400" />
                  {plan.created}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
