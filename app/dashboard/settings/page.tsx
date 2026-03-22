"use client";

import { CheckCircle, XCircle } from "lucide-react";
import Header from "@/components/Header";

const integrations = [
  { name: "Supabase", description: "PostgreSQL database & auth", status: "connected" },
  { name: "Vercel", description: "Deployment & serverless", status: "pending" },
  { name: "Pinecone", description: "Vector database for AI", status: "pending" },
  { name: "Stitch", description: "Data pipeline / ETL", status: "pending" },
  { name: "Context7", description: "Contextual AI layer", status: "pending" },
];

export default function SettingsPage() {
  return (
    <>
      <Header title="Settings" subtitle="Integrations & configuration" />
      <div className="p-6 space-y-6">
        {/* Company Info */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-800 mb-4">Company</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Company Name", value: "Bevoyager.ai" },
              { label: "Industry", value: "AI-powered travel" },
              { label: "Stage", value: "Pre-launch (Early Access)" },
              { label: "Registered", value: "United Kingdom" },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-xs text-slate-400 mb-0.5">{label}</p>
                <p className="text-sm font-medium text-slate-800">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Integrations */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-800 mb-4">Integrations</p>
          <div className="space-y-3">
            {integrations.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50"
              >
                <div>
                  <p className="text-sm font-medium text-slate-800">{item.name}</p>
                  <p className="text-xs text-slate-400">{item.description}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {item.status === "connected" ? (
                    <>
                      <CheckCircle size={14} className="text-emerald-500" />
                      <span className="text-xs text-emerald-600 font-medium">Connected</span>
                    </>
                  ) : (
                    <>
                      <XCircle size={14} className="text-slate-400" />
                      <span className="text-xs text-slate-400 font-medium">Pending API key</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-800 mb-4">Product</p>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Tagline</span>
              <span className="text-slate-800 font-medium italic">"We&apos;re crafting the boat for your next journey"</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Core principle</span>
              <span className="text-slate-800 font-medium">Human-first AI</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Frontend</span>
              <span className="text-slate-800 font-medium">Next.js + Framer Motion</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Status</span>
              <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
                Early Access
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
