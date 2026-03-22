"use client";

import { Users, Map, Sparkles, MousePointerClick } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";

const signupData = [
  { month: "Oct", users: 12 },
  { month: "Nov", users: 28 },
  { month: "Dec", users: 45 },
  { month: "Jan", users: 72 },
  { month: "Feb", users: 110 },
  { month: "Mar", users: 164 },
];

const plansData = [
  { month: "Oct", plans: 5 },
  { month: "Nov", plans: 14 },
  { month: "Dec", plans: 22 },
  { month: "Jan", plans: 38 },
  { month: "Feb", plans: 61 },
  { month: "Mar", plans: 94 },
];

const recentUsers = [
  { name: "Aisha Patel", email: "aisha@email.com", date: "Mar 21, 2025", status: "Waitlist" },
  { name: "James Okafor", email: "james@email.com", date: "Mar 20, 2025", status: "Active" },
  { name: "Sofia Moreno", email: "sofia@email.com", date: "Mar 19, 2025", status: "Waitlist" },
  { name: "Liam Chen", email: "liam@email.com", date: "Mar 18, 2025", status: "Active" },
  { name: "Fatima Hassan", email: "fatima@email.com", date: "Mar 17, 2025", status: "Waitlist" },
];

export default function DashboardPage() {
  return (
    <>
      <Header title="Overview" subtitle="Bevoyager.ai — Internal Dashboard" />
      <div className="p-6 space-y-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard title="Total Signups" value="164" change={49} icon={Users} color="blue" />
          <StatCard title="Travel Plans" value="94" change={54} icon={Map} color="emerald" />
          <StatCard title="AI Requests" value="1,240" change={32} icon={Sparkles} color="violet" />
          <StatCard title="Waitlist Clicks" value="3,891" change={18} icon={MousePointerClick} color="amber" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Signups Chart */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-sm font-semibold text-slate-800 mb-4">User Signups Over Time</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={signupData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Plans Chart */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-sm font-semibold text-slate-800 mb-4">Travel Plans Generated</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={plansData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="plans" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-800 mb-4">Recent Signups</p>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-100">
                <th className="pb-2 font-medium">Name</th>
                <th className="pb-2 font-medium">Email</th>
                <th className="pb-2 font-medium">Joined</th>
                <th className="pb-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentUsers.map((u) => (
                <tr key={u.email} className="border-b border-slate-50 hover:bg-slate-50">
                  <td className="py-3 font-medium text-slate-800">{u.name}</td>
                  <td className="py-3 text-slate-500">{u.email}</td>
                  <td className="py-3 text-slate-500">{u.date}</td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        u.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
