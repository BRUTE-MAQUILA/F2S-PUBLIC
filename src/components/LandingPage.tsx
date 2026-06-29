import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, MapPin, ShieldAlert, BarChart2, CheckCircle, Award, Crown, Zap, Clock, Star, ThumbsUp, Wrench, Shield, Users } from "lucide-react";

interface LandingPageProps {
  onStartReport: () => void;
  onExploreMap: () => void;
  onOpenAnalytics: () => void;
  stats: {
    total: number;
    resolved: number;
    activeAuthorities: number;
    cities: number;
  };
}

export default function LandingPage({
  onStartReport,
  onExploreMap,
  onOpenAnalytics,
  stats,
}: LandingPageProps) {
  const [timeframe, setTimeframe] = useState<"weekly" | "allTime">("weekly");

  const topFinders = {
    weekly: [
      { rank: 1, name: "Aarav Mehta", badge: "Sentinel Prime", finds: 12, accuracy: "98.2%", points: 1450 },
      { rank: 2, name: "Ananya Iyer", badge: "Spotter Elite", finds: 10, accuracy: "96.5%", points: 1180 },
      { rank: 3, name: "Devendra Rao", badge: "Civic Scout", finds: 8, accuracy: "94.1%", points: 920 },
      { rank: 4, name: "Meera Nair", badge: "Local Sentinel", finds: 7, accuracy: "92.0%", points: 790 },
    ],
    allTime: [
      { rank: 1, name: "Rajesh Kumar", badge: "Grand Sentinel", finds: 114, accuracy: "98.9%", points: 14200 },
      { rank: 2, name: "Vikram Malhotra", badge: "Supreme Guardian", finds: 94, accuracy: "97.4%", points: 11150 },
      { rank: 3, name: "Priyanka Sen", badge: "Master Spotter", finds: 81, accuracy: "95.8%", points: 9400 },
      { rank: 4, name: "Aditya Joshi", badge: "Civic Sentinel", finds: 68, accuracy: "94.2%", points: 7850 },
    ]
  };

  const topAuthorities = {
    weekly: [
      { rank: 1, name: "Water Supply Infrastructure", abbreviation: "WSI", resolved: 34, speed: "2.1 hrs", satisfaction: "4.9/5" },
      { rank: 2, name: "Roads & Pavement Authority", abbreviation: "RPA", resolved: 28, speed: "3.4 hrs", satisfaction: "4.7/5" },
      { rank: 3, name: "Electrical Grid & Power", abbreviation: "EGP", resolved: 22, speed: "1.8 hrs", satisfaction: "4.6/5" },
      { rank: 4, name: "Sewerage & Environment", abbreviation: "SED", resolved: 17, speed: "4.5 hrs", satisfaction: "4.3/5" },
    ],
    allTime: [
      { rank: 1, name: "Roads & Pavement Authority", abbreviation: "RPA", resolved: 482, speed: "3.1 hrs", satisfaction: "4.8/5" },
      { rank: 2, name: "Water Supply Infrastructure", abbreviation: "WSI", resolved: 415, speed: "2.4 hrs", satisfaction: "4.9/5" },
      { rank: 3, name: "Electrical Grid & Power", abbreviation: "EGP", resolved: 364, speed: "1.9 hrs", satisfaction: "4.7/5" },
      { rank: 4, name: "Waste Management Bureau", abbreviation: "WMB", resolved: 298, speed: "4.1 hrs", satisfaction: "4.4/5" },
    ]
  };
  return (
    <div id="landing-page" className="relative min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between overflow-x-hidden">
      {/* Background visual particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse delay-700" />
      </div>

      <main className="max-w-7xl mx-auto px-6 py-16 flex-grow flex flex-col justify-center relative z-10">
        {/* HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs px-3 py-1.5 rounded-full font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              AI Civic Operating System
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-none">
              Find. Analyze.<br />
              <span className="text-emerald-600">Alert. Solve.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 max-w-xl font-normal leading-relaxed">
              Every citizen becomes the eyes of the city. Every report is instantly analyzed by multi-agent AI. Every municipal authority receives structured, actionable solutions instead of raw complaints.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                id="btn-report-now"
                onClick={onStartReport}
                className="flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 group transform active:scale-95"
              >
                Report Emergency / Issue
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="btn-explore-map"
                onClick={onExploreMap}
                className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 px-8 py-4 rounded-xl font-medium transition-all duration-200 shadow-sm hover:shadow active:scale-95"
              >
                Explore Live City Map
              </button>
            </div>
          </div>

          {/* Map & floating elements mockup on the right */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 w-full max-w-md">
              {/* Map mockup */}
              <div className="h-64 rounded-2xl bg-slate-100 overflow-hidden relative border border-slate-200/60">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px]" />
                {/* SVG decorative roads */}
                <svg className="absolute inset-0 w-full h-full opacity-60" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0,50 L 400,50 M 150,0 L 150,300 M 0,200 L 400,100" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
                  <circle cx="150" cy="50" r="16" fill="#10b981" fillOpacity="0.2" />
                  <circle cx="150" cy="50" r="6" fill="#10b981" />
                  <circle cx="280" cy="130" r="20" fill="#ef4444" fillOpacity="0.2" className="animate-ping" />
                  <circle cx="280" cy="130" r="8" fill="#ef4444" />
                </svg>
                {/* Floating GPS node */}
                <div className="absolute top-4 right-4 bg-slate-900/90 text-white text-[10px] font-mono px-2 py-1 rounded backdrop-blur-sm shadow flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-emerald-400" />
                  LAT: 18.5204 N
                </div>
              </div>

              {/* Mock AI Diagnostic Output */}
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 bg-emerald-50/75 border border-emerald-100 rounded-xl p-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 flex-shrink-0 font-bold text-sm">
                    AI
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-semibold uppercase text-emerald-800 tracking-wider">Severity: High</span>
                      <span className="text-[10px] text-emerald-600 font-medium bg-emerald-100/50 px-1.5 py-0.5 rounded">97% Conf.</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">
                      "Pavement fracture detected in Sector 4 Lane. Routing to Highway Department."
                    </p>
                  </div>
                </div>

                {/* Dispatch Status */}
                <div className="flex items-center justify-between text-xs px-2">
                  <span className="text-slate-500 flex items-center gap-1.5 font-medium">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    Dispatching Repair Crew
                  </span>
                  <span className="text-slate-400 font-mono">EST: 2.4 hrs</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STATISTICS SECTION */}
        <div className="mt-24 border-t border-slate-200/80 pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4 bg-white rounded-2xl border border-slate-200/50 shadow-sm">
              <span className="block text-4xl font-extrabold text-slate-900">{stats.total}</span>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Reports Logged</span>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-slate-200/50 shadow-sm">
              <span className="block text-4xl font-extrabold text-emerald-600">{stats.resolved}</span>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Resolved Cases</span>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-slate-200/50 shadow-sm">
              <span className="block text-4xl font-extrabold text-slate-900">{stats.activeAuthorities}</span>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Solver Units</span>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-slate-200/50 shadow-sm">
              <span className="block text-4xl font-extrabold text-slate-900">{stats.cities}</span>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Cities Connected</span>
            </div>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div className="mt-28 space-y-12 text-center">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">How F2S Transforms Civic Repair</h2>
            <p className="text-slate-500 text-sm md:text-base font-normal">
              Replacing chaotic notification chains with a unified, state-authorized emergency routing loop.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="space-y-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm relative group hover:shadow transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-white font-bold flex items-center justify-center mx-auto text-lg group-hover:scale-105 transition-transform">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900">Find</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Citizens find an issue and capture a photo, write descriptions, or speak a voice note. Location is captured automatically.
              </p>
            </div>

            <div className="space-y-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm relative group hover:shadow transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center mx-auto text-lg group-hover:scale-105 transition-transform">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900">Analyze</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Gemini Multi-Agent AI detects the issue, categories, assigns severity, identifies duplicate clusters, and writes summaries.
              </p>
            </div>

            <div className="space-y-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm relative group hover:shadow transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center mx-auto text-lg group-hover:scale-105 transition-transform">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900">Alert</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Instant smart routing issues alarms to specific departments. Critical emergencies trigger immediate audio alarms and fire/hospital coordinates.
              </p>
            </div>

            <div className="space-y-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm relative group hover:shadow transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-white font-bold flex items-center justify-center mx-auto text-lg group-hover:scale-105 transition-transform">
                04
              </div>
              <h3 className="text-base font-bold text-slate-900">Solve</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Solver units use real-time maps and AI budget recommendation matrices. Work starts, evidence is logged, and citizens confirm closure.
              </p>
            </div>
          </div>
        </div>

        {/* LEADERBOARD SECTION */}
        <div className="mt-28 space-y-8">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs px-3 py-1.5 rounded-full font-semibold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              Municipal Honor Roll
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">City Merit & Resolution Leaderboard</h2>
            <p className="text-slate-500 text-sm font-normal">
              Tracking top-performing Citizen Guardians identifying faults, and the speed & quality of active Municipal Solver Departments.
            </p>
            {/* Timeframe Selector */}
            <div className="flex justify-center pt-2">
              <div className="bg-slate-200 p-1 rounded-xl flex gap-1">
                <button
                  onClick={() => setTimeframe("weekly")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    timeframe === "weekly"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Weekly Sprint
                </button>
                <button
                  onClick={() => setTimeframe("allTime")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    timeframe === "allTime"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  All-Time Legends
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Citizen Finders Column */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-xl space-y-6 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Top Citizen Finders</h3>
                    <p className="text-[11px] text-slate-400 font-medium">Ranked by verified issue detection</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Active Guardians
                </span>
              </div>

              <div className="space-y-3">
                {topFinders[timeframe].map((finder) => (
                  <div 
                    key={finder.rank}
                    className="flex items-center justify-between p-3.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-2xl transition-all hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      {/* Rank badge */}
                      <div className={`w-8 h-8 rounded-xl font-bold flex items-center justify-center text-xs border ${
                        finder.rank === 1 
                          ? "bg-amber-100 text-amber-800 border-amber-200" 
                          : finder.rank === 2
                          ? "bg-slate-100 text-slate-700 border-slate-200"
                          : finder.rank === 3
                          ? "bg-orange-100 text-orange-800 border-orange-200"
                          : "bg-slate-50 text-slate-500 border-slate-100"
                      }`}>
                        {finder.rank === 1 ? <Crown className="w-4 h-4 text-amber-600" /> : finder.rank}
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold text-slate-900">{finder.name}</span>
                          <span className="text-[9px] font-bold bg-slate-200/70 text-slate-600 px-1.5 py-0.5 rounded">
                            {finder.badge}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-slate-400 font-medium mt-0.5">
                          <span className="flex items-center gap-1">
                            <CheckCircle className="w-3 h-3 text-emerald-500" />
                            {finder.finds} Faults Found
                          </span>
                          <span>•</span>
                          <span>Accuracy: {finder.accuracy}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="block text-xs font-bold text-slate-900">{finder.points.toLocaleString()}</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Rep Points</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Solving Authorities Column */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-48 h-48 bg-slate-800 rounded-full opacity-20 pointer-events-none" />
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Solver Municipal Units</h3>
                    <p className="text-[11px] text-slate-400 font-medium">Ranked by resolution time & ratings</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Active Units
                </span>
              </div>

              <div className="space-y-3 relative z-10">
                {topAuthorities[timeframe].map((auth) => (
                  <div 
                    key={auth.rank}
                    className="flex items-center justify-between p-3.5 bg-slate-950/40 hover:bg-slate-950/80 border border-slate-800/80 rounded-2xl transition-all"
                  >
                    <div className="flex items-center gap-3">
                      {/* Rank badge */}
                      <div className={`w-8 h-8 rounded-xl font-bold flex items-center justify-center text-xs border ${
                        auth.rank === 1 
                          ? "bg-amber-500/10 text-amber-400 border-amber-500/20" 
                          : auth.rank === 2
                          ? "bg-slate-400/10 text-slate-300 border-slate-400/20"
                          : auth.rank === 3
                          ? "bg-orange-500/10 text-orange-400 border-orange-500/20"
                          : "bg-slate-800/30 text-slate-400 border-slate-800/50"
                      }`}>
                        {auth.rank === 1 ? <Crown className="w-4 h-4 text-amber-400" /> : auth.rank}
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold text-white leading-tight">{auth.name}</span>
                          <span className="text-[9px] font-extrabold bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded uppercase">
                            {auth.abbreviation}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-slate-400 font-medium mt-0.5">
                          <span className="flex items-center gap-1">
                            <Zap className="w-3 h-3 text-amber-400" />
                            {auth.resolved} Solved
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {auth.speed} Avg Speed
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="block text-xs font-bold text-emerald-400">{auth.satisfaction}</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Public Sat.</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-8 px-6 text-center text-xs text-slate-400 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-900 tracking-wider">F2S</span>
            <span className="text-slate-300">|</span>
            <span>Civic Emergency Operating System</span>
          </div>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-slate-600 transition-colors font-medium">About</a>
            <a href="#privacy" className="hover:text-slate-600 transition-colors font-medium">Privacy Portal</a>
            <a href="#github" className="hover:text-slate-600 transition-colors font-medium">GitHub Repository</a>
            <a href="#contact" className="hover:text-slate-600 transition-colors font-medium">City Contacts</a>
          </div>
          <div>
            <span>© 2026 F2S Civic OS. Fully Sandboxed Hackathon Build.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
