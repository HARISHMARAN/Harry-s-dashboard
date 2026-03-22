"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Header from "@/components/Header";

const monthlyData = [
  { month: "Oct", users: 12, plans: 5, aiRequests: 48 },
  { month: "Nov", users: 28, plans: 14, aiRequests: 112 },
  { month: "Dec", users: 45, plans: 22, aiRequests: 198 },
  { month: "Jan", users: 72, plans: 38, aiRequests: 320 },
  { month: "Feb", users: 110, plans: 61, aiRequests: 540 },
  { month: "Mar", users: 164, plans: 94, aiRequests: 1240 },
];

const topDestinations = [
  { name: "Japan", value: 18 },
  { name: "Italy", value: 14 },
  { name: "Thailand", value: 12 },
  { name: "Spain", value: 10 },
  { name: "UK", value: 9 },
  { name: "Other", value: 31 },
];

const COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#94a3b8"];

const deviceData = [
  { name: "Mobile", value: 58 },
  { name: "Desktop", value: 35 },
  { name: "Tablet", value: 7 },
];

const DEVICE_COLORS = ["#3b82f6", "#10b981", "#f59e0b"];

export default function AnalyticsPage() {
  return (
    <>
      <Header title="Analytics" subtitle="Platform performance metrics" />
      <div className="p-6 space-y-4">
        {/* Growth Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-800 mb-4">Platform Growth</p>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} name="Users" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="plans" stroke="#10b981" strokeWidth={2} name="Plans" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* AI Requests */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-sm font-semibold text-slate-800 mb-4">AI Requests / Month</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="aiRequests" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="AI Requests" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Device Split */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-sm font-semibold text-slate-800 mb-4">Device Split</p>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                >
                  {deviceData.map((_, i) => (
                    <Cell key={i} fill={DEVICE_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-1 mt-2">
              {deviceData.map((d, i) => (
                <div key={d.name} className="flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ background: DEVICE_COLORS[i] }} />
                    {d.name}
                  </span>
                  <span className="font-medium">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Destinations */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-800 mb-4">Top Destinations</p>
          <div className="flex flex-wrap gap-3">
            {topDestinations.map((d, i) => (
              <div
                key={d.name}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-100 bg-slate-50"
              >
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
                <span className="text-sm font-medium text-slate-700">{d.name}</span>
                <span className="text-xs text-slate-400">{d.value} plans</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
