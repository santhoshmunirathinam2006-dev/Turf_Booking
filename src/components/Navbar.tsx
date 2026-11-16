"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser, PRESET_USERS } from "@/context/UserContext";
import {
  Shield,
  User,
  AlertCircle,
  Sun,
  Moon,
  LogOut,
  X,
  AlertTriangle,
} from "lucide-react";

export function Navbar() {
  const router = useRouter();
  const {
    currentUser,
    setCurrentUser,
    defaulterInfo,
    isDark,
    toggleTheme,
    portalRole,
    portalRoleReady,
    exitPortalSession,
  } = useUser();

  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // If no portal role has been selected yet, hide the navigation bar
  if (!portalRoleReady || !portalRole) {
    return null;
  }

  const isClient = portalRole === "client";
  const isAdmin = portalRole === "admin";

  const handleConfirmExit = () => {
    setShowExitConfirm(false);
    exitPortalSession();
    router.push("/");
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 text-white shadow-md transition-colors duration-200 border-b ${
          isClient
            ? "bg-[#2874f0] dark:bg-slate-900 border-blue-600/30 dark:border-slate-800"
            : "bg-emerald-700 dark:bg-slate-900 border-emerald-600/30 dark:border-slate-800"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Brand Logo & Role Badge (No switching links) */}
            <div className="flex items-center gap-3 sm:gap-4">
              <Link
                href={isClient ? "/" : "/admin"}
                className="flex items-center gap-2 group"
              >
                <span className="text-2xl filter drop-shadow">
                  {isClient ? "🏸" : "🛡️"}
                </span>
                <div>
                  <span className="font-black text-lg sm:text-xl tracking-tight text-white italic">
                    Apex<span className={isClient ? "text-yellow-300 dark:text-blue-400" : "text-yellow-300 dark:text-emerald-400"}>Badminton</span>
                  </span>
                  <span className="block text-[9px] sm:text-[10px] text-blue-100 dark:text-slate-400 uppercase tracking-widest font-semibold -mt-1">
                    Turf Arena & Community
                  </span>
                </div>
              </Link>

              {/* Locked Role Badge */}
              <div
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black tracking-wide uppercase border shadow-inner ${
                  isClient
                    ? "bg-blue-800/80 dark:bg-blue-950/70 text-yellow-300 dark:text-blue-300 border-blue-500/40 dark:border-blue-800"
                    : "bg-emerald-800/80 dark:bg-emerald-950/70 text-yellow-300 dark:text-emerald-300 border-emerald-500/40 dark:border-emerald-800"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{isClient ? "Client Portal (Locked)" : "Admin Portal (Locked)"}</span>
              </div>
            </div>

            {/* Right Controls: Dark Mode, (Player switcher if client), Exit Portal Button */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Defaulter Alert Tag (Client Only) */}
              {isClient && defaulterInfo.isDefaulter && (
                <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 bg-red-600 text-white text-xs font-bold rounded-full animate-pulse">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Defaulter Flagged
                </span>
              )}

              {/* Dark Mode Toggle Button */}
              <button
                onClick={toggleTheme}
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                className="p-2 rounded-xl bg-black/15 hover:bg-black/25 dark:bg-slate-800 dark:hover:bg-slate-700 text-yellow-300 dark:text-amber-400 transition-all border border-white/10 dark:border-slate-700 shadow-sm"
              >
                {isDark ? (
                  <Sun className="w-4 h-4 animate-in spin-in-90 duration-300" />
                ) : (
                  <Moon className="w-4 h-4 animate-in spin-in-90 duration-300" />
                )}
              </button>

              {/* Player Profile Switcher (Only in Client Mode) */}
              {isClient && (
                <div className="flex items-center gap-2 bg-blue-800/80 dark:bg-slate-800 px-2.5 sm:px-3 py-1.5 rounded-xl border border-blue-600/40 dark:border-slate-700 text-xs">
                  <User className="w-4 h-4 text-yellow-300 dark:text-blue-400 shrink-0" />
                  <div className="flex flex-col text-left">
                    <span className="text-[9px] text-blue-200 dark:text-slate-400 uppercase font-medium">Player:</span>
                    <select
                      value={currentUser.phone}
                      onChange={(e) => {
                        const selected = PRESET_USERS.find((u) => u.phone === e.target.value);
                        if (selected) setCurrentUser(selected);
                      }}
                      className="bg-transparent text-white font-semibold text-xs focus:outline-none cursor-pointer max-w-[120px] sm:max-w-none truncate"
                    >
                      {PRESET_USERS.map((user) => (
                        <option
                          key={user.phone}
                          value={user.phone}
                          className="text-slate-900 bg-white dark:bg-slate-800 dark:text-white"
                        >
                          {user.name} ({user.phone})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Admin Indicator (Only in Admin Mode) */}
              {isAdmin && (
                <div className="hidden md:flex items-center gap-2 bg-emerald-800/80 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-emerald-600/40 dark:border-slate-700 text-xs font-bold text-emerald-100 dark:text-emerald-300">
                  <Shield className="w-4 h-4 text-yellow-300 dark:text-emerald-400" />
                  <span>Authorized Venue Admin</span>
                </div>
              )}

              {/* Exit Portal / Log Out Button (The ONLY way to change roles) */}
              <button
                onClick={() => setShowExitConfirm(true)}
                title="Exit current portal and return to role selection"
                className="px-3 py-2 bg-red-600/90 hover:bg-red-600 text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm border border-red-500/40"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Exit Portal</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Confirmation Modal to Exit Portal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-400">
                <div className="p-2 bg-amber-100 dark:bg-amber-950/60 rounded-xl">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  Exit {isClient ? "Client" : "Admin"} Portal?
                </h3>
              </div>
              <button
                onClick={() => setShowExitConfirm(false)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              You are currently locked into the <strong>{isClient ? "Client / Player" : "Turf Admin"}</strong> interface.
              Exiting will terminate your active session and return you to the initial portal selection screen.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel & Stay
              </button>
              <button
                type="button"
                onClick={handleConfirmExit}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                Exit & Switch Role
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
