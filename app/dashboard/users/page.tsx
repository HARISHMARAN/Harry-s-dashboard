"use client";

import { useState } from "react";
import { Search, Download } from "lucide-react";
import Header from "@/components/Header";

const users = [
  { id: 1, name: "Aisha Patel", email: "aisha@email.com", country: "India", joined: "Mar 21, 2025", status: "Waitlist", plans: 0 },
  { id: 2, name: "James Okafor", email: "james@email.com", country: "Nigeria", joined: "Mar 20, 2025", status: "Active", plans: 3 },
  { id: 3, name: "Sofia Moreno", email: "sofia@email.com", country: "Spain", joined: "Mar 19, 2025", status: "Waitlist", plans: 0 },
  { id: 4, name: "Liam Chen", email: "liam@email.com", country: "Singapore", joined: "Mar 18, 2025", status: "Active", plans: 7 },
  { id: 5, name: "Fatima Hassan", email: "fatima@email.com", country: "UAE", joined: "Mar 17, 2025", status: "Waitlist", plans: 0 },
  { id: 6, name: "Marco Ricci", email: "marco@email.com", country: "Italy", joined: "Mar 15, 2025", status: "Active", plans: 2 },
  { id: 7, name: "Priya Sharma", email: "priya@email.com", country: "India", joined: "Mar 14, 2025", status: "Active", plans: 5 },
  { id: 8, name: "Carlos Silva", email: "carlos@email.com", country: "Brazil", joined: "Mar 12, 2025", status: "Waitlist", plans: 0 },
];

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = users.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || u.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <>
      <Header title="Users" subtitle={`${users.length} total users`} />
      <div className="p-6 space-y-4">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            {["All", "Active", "Waitlist"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                  filter === f
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Download size={14} />
            Export
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-slate-500">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Country</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3 font-medium">Plans</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-b border-slate-50 hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-800">{u.name}</td>
                  <td className="px-4 py-3 text-slate-500">{u.email}</td>
                  <td className="px-4 py-3 text-slate-500">{u.country}</td>
                  <td className="px-4 py-3 text-slate-500">{u.joined}</td>
                  <td className="px-4 py-3 text-slate-700 font-medium">{u.plans}</td>
                  <td className="px-4 py-3">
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
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
