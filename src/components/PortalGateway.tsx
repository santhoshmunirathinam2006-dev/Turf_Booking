"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import {
  Users,
  Shield,
  ShoppingBag,
  MessageCircle,
  Calendar,
  Lock,
  ArrowRight,
  Sun,
  Moon,
  Clock,
  CheckCircle2,
  FileText,
  Sliders,
} from "lucide-react";

export function PortalGateway() {
  const router = useRouter();
  const { selectPortalRole, isDark, toggleTheme } = useUser();

  const handleSelectClient = () => {
    selectPortalRole("client");
    router.push("/");
  };

  const handleSelectAdmin = () => {
    selectPortalRole("admin");
    router.push("/admin");
  };

  return (
    <div className="min-h-[85vh] flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto w-full space-y-8">
        {/* Header with Dark Mode Toggle */}
        <div className="text-center relative">
          <div className="absolute right-0 top-0">
            <button
              onClick={toggleTheme}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-amber-400 border border-slate-200 dark:border-slate-700 shadow-sm hover:scale-105 transition-all"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 rounded-full text-xs font-black tracking-wide uppercase mb-3">
            <span>🏸</span>
            <span>Apex Badminton Arena & Community Platform</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Select Your Portal
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            Choose your access mode to proceed. You will be strictly locked into your selected role for this session.
          </p>
        </div>

        {/* Lock Warning Banner */}
        <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 rounded-2xl p-4 flex items-start gap-3 text-amber-900 dark:text-amber-200 text-xs sm:text-sm shadow-sm">
          <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-black uppercase tracking-wide">Strict Single-Role Access:</span>
            <p className="mt-0.5 text-amber-800 dark:text-amber-300">
              You can only access one portal at a time. No cross-switching is allowed once you enter. To switch roles later, you must explicitly exit your session.
            </p>
          </div>
        </div>

        {/* 2-Option Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Client Portal */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-blue-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between hover:border-blue-500 dark:hover:border-blue-500 transition-all hover:shadow-xl group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                  🏸
                </div>
                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-black rounded-full border border-blue-200 dark:border-blue-800">
                  Player View
                </span>
              </div>

              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                Client Portal
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                For badminton players, teams, and community members.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <ShoppingBag className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <span><strong>Court Booking:</strong> 1-hr slots, 8 photos catalog, team OTPs, split UPI.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <Users className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <span><strong>Status Tab:</strong> Real-time partner finding & matching with court selection.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <MessageCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <span><strong>Chat Tab:</strong> Ephemeral WhatsApp-like chat (zero database storage).</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <span><strong>History & Reports:</strong> Match transactions, refunds, and feedback threads.</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handleSelectClient}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-black text-sm rounded-2xl shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 group-hover:gap-3"
              >
                <span>Enter as Client / Player</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: Admin Portal */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-emerald-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between hover:border-emerald-500 dark:hover:border-emerald-500 transition-all hover:shadow-xl group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                  🛡️
                </div>
                <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-black rounded-full border border-emerald-200 dark:border-emerald-800">
                  Turf Admin
                </span>
              </div>

              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                Admin Portal
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                For venue owners, managers, and operational staff.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Availability Tab:</strong> Live display of all unbooked court slot timings.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Slot Manager:</strong> Bulk date-time range slot blocker & broadcasts.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>History Tab:</strong> Complete financial ledger with client names & timestamps.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <Sliders className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Court Setup:</strong> 44ft x 20ft BWF dimensions & facility specifications.</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handleSelectAdmin}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm rounded-2xl shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 group-hover:gap-3"
              >
                <span>Enter as Turf Admin</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center text-xs text-slate-400 dark:text-slate-500 pt-2">
          Apex Badminton Arena & Community Platform • Strictly Badmiton Courts & Facilities
        </div>
      </div>
    </div>
  );
}
