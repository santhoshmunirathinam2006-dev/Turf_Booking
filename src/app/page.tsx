"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { PortalGateway } from "@/components/PortalGateway";
import { StatusTab } from "@/components/tabs/StatusTab";
import { ChatTab } from "@/components/tabs/ChatTab";
import { BookingTab } from "@/components/tabs/BookingTab";
import { HistoryTab } from "@/components/tabs/HistoryTab";
import { ReportTab } from "@/components/tabs/ReportTab";
import {
  Users,
  MessageCircle,
  ShoppingBag,
  FileText,
  ShieldAlert,
  Shield,
  Lock,
  ArrowRight,
  LogOut,
} from "lucide-react";

export default function ClientPortalPage() {
  const router = useRouter();
  const {
    activeTab,
    setActiveTab,
    activeChatRoom,
    portalRole,
    portalRoleReady,
    exitPortalSession,
  } = useUser();

  const tabs = [
    {
      id: "status",
      label: "1. Status Tab",
      subtitle: "Partner Finding",
      icon: Users,
    },
    {
      id: "chat",
      label: "2. Chat Tab",
      subtitle: "WhatsApp Ephemeral",
      icon: MessageCircle,
      badge: activeChatRoom ? "Active Room" : undefined,
    },
    {
      id: "booking",
      label: "3. Booking Tab",
      subtitle: "Courts & Split UPI",
      icon: ShoppingBag,
    },
    {
      id: "history",
      label: "4. History Tab",
      subtitle: "Bookings & Refunds",
      icon: FileText,
    },
    {
      id: "report",
      label: "5. Report Tab",
      subtitle: "Disputes & Feedback",
      icon: ShieldAlert,
    },
  ];

  // 1. Initial Loading or No Role Selected: Show Gateway
  if (!portalRoleReady || !portalRole) {
    return <PortalGateway />;
  }

  // 2. Role Locked into Admin: Block Client Tab Access & Guard
  if (portalRole === "admin") {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="bg-white dark:bg-slate-900 border-2 border-emerald-500 dark:border-emerald-600 rounded-3xl p-8 max-w-lg w-full shadow-2xl text-center space-y-5">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 rounded-2xl mx-auto flex items-center justify-center text-3xl shadow-md">
            🛡️
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 rounded-full text-xs font-bold mb-2">
              <Lock className="w-3.5 h-3.5" />
              <span>Role Switching Disabled</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              Admin Portal Active
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              You are currently locked into the <strong>Turf Admin</strong> role for this session. Switching to Client mode is not permitted.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              href="/admin"
              className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Go to Admin Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => {
                exitPortalSession();
                router.push("/");
              }}
              className="py-3 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-4 h-4 text-red-500" />
              <span>Exit Session</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. Role Locked into Client: Render 5-Tab Client Platform
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* 5-Tab Navigation Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-2 transition-colors">
        <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all text-left relative ${
                  isActive
                    ? "bg-[#2874f0] dark:bg-blue-600 text-white shadow-md shadow-blue-100 dark:shadow-none"
                    : "bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700/60"
                }`}
              >
                <div
                  className={`p-2 rounded-lg ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-black text-xs truncate tracking-tight">{tab.label}</p>
                  <p
                    className={`text-[10px] truncate ${
                      isActive ? "text-blue-100 dark:text-blue-200" : "text-slate-400 dark:text-slate-400"
                    }`}
                  >
                    {tab.subtitle}
                  </p>
                </div>

                {tab.badge && (
                  <span className="absolute top-2 right-2 px-1.5 py-0.5 bg-emerald-500 text-white text-[9px] font-black rounded-full animate-pulse">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content Display */}
      <div>
        {activeTab === "status" && <StatusTab />}
        {activeTab === "chat" && <ChatTab />}
        {activeTab === "booking" && <BookingTab />}
        {activeTab === "history" && <HistoryTab />}
        {activeTab === "report" && <ReportTab />}
      </div>
    </div>
  );
}
