import React from "react";
import { DataCard } from "../components/ui/DataCard";
import { ArrowRight, Activity, AlertTriangle, Droplet } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const MOCK_DATA = Array.from({ length: 24 }).map((_, i) => ({
  time: `${i}:00`,
  glucose: 100 + Math.sin(i / 2) * 20 + 10
}));

export function Dashboard() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Your metabolic status is stable.</p>
        </div>
        <div className="flex items-center px-4 py-1.5 bg-white border border-gray-200 rounded-full shadow-sm">
          <div className="w-3 h-3 rounded-full bg-primary mr-2 shadow-[0_0_0_2px_rgba(13,122,135,0.2)]"></div>
          <span className="text-xs font-semibold text-gray-700">Sensor<br/>Connected</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Glucose Card */}
        <DataCard className="col-span-1 lg:col-span-2 p-8 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 tracking-wider mb-4 uppercase">Current Glucose</p>
            <div className="flex items-baseline space-x-2">
              <span className="text-7xl font-bold text-primary tracking-tighter">112</span>
              <span className="text-gray-500 font-medium">mg/dL</span>
            </div>
            <p className="text-sm text-primary font-medium mt-4 flex items-center">
              <ArrowRight className="w-4 h-4 mr-2" />
              Steady over last hour
            </p>
          </div>
          
          <div className="relative w-48 h-48 flex-shrink-0 hidden sm:block">
            {/* Simple Gauge CSS rendering */}
            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
              <circle cx="50" cy="50" r="40" stroke="#e5e7eb" strokeWidth="12" fill="none" />
              <circle cx="50" cy="50" r="40" stroke="#0d7a87" strokeWidth="12" fill="none" strokeDasharray="251.2" strokeDashoffset="100.48" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Droplet className="w-6 h-6 text-primary mb-2" />
              <div className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-md">In Range</div>
            </div>
          </div>
        </DataCard>

        {/* Predictive Guardian Card */}
        <div className="bg-[#ffe8e8] border border-[#ffcdcd] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center text-[#b91c1c] font-bold text-xs tracking-wider mb-2 uppercase">
              <AlertTriangle className="w-4 h-4 mr-2" fill="#b91c1c" stroke="#ffe8e8" />
              Predictive Guardian
            </div>
            <h3 className="text-2xl font-bold text-[#b91c1c] mb-3">Elevated Risk</h3>
            <p className="text-sm text-[#991b1b] leading-relaxed">
              Moderate probability of hypoglycemia in the next 45 minutes due to active insulin bolus from lunch combined with your recent walk.
            </p>
          </div>
          <button className="w-full mt-6 bg-[#b91c1c] hover:bg-[#991b1b] text-white font-semibold py-3 rounded-lg transition-colors text-sm">
            Acknowledge & Set Alert
          </button>
        </div>
      </div>

      {/* Log Buttons */}
      <div className="grid grid-cols-3 gap-4 lg:gap-6">
        {['Log Meal', 'Log Insulin', 'Log Activity'].map((label, i) => (
          <button key={label} className="bg-white border border-gray-100 shadow-sm rounded-xl py-6 flex flex-col items-center justify-center hover:border-primary/30 transition-all hover:shadow-md">
            {i === 0 && <svg className="w-6 h-6 text-gray-400 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 2v20M7 2v20M3 6v16M15 2v20M21 2v20M15 12h6M3 6h8"/></svg>}
            {i === 1 && <svg className="w-6 h-6 text-gray-400 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="2" width="6" height="4"/><path d="M10 6v14a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V6"/></svg>}
            {i === 2 && <svg className="w-6 h-6 text-gray-400 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="5" r="2"/><path d="M5 22v-5l2-4-2-4 3-2h4l3 2-2 4 2 4v5"/></svg>}
            <span className="text-sm font-semibold text-gray-700">{label}</span>
          </button>
        ))}
      </div>

      {/* 24h Metabolic Trend */}
      <DataCard className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-gray-900">24h Metabolic Trend</h2>
          <button className="text-sm font-semibold text-primary hover:underline">View Details ›</button>
        </div>
        
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_DATA} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorGlucose" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d7a87" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#0d7a87" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#f0f0f0" />
              <Tooltip />
              <Area type="monotone" dataKey="glucose" stroke="#0d7a87" strokeWidth={3} fillOpacity={1} fill="url(#colorGlucose)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center space-x-6 mt-4 pl-2">
          <div className="flex items-center text-xs text-gray-500"><div className="w-3 h-1 bg-primary mr-2"></div>Glucose</div>
          <div className="flex items-center text-xs text-gray-500"><div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>Carbs</div>
          <div className="flex items-center text-xs text-gray-500"><div className="w-2 h-2 rounded-full bg-primary mr-2"></div>Insulin</div>
        </div>
      </DataCard>
    </div>
  );
}
