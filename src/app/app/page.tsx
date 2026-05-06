"use client";

import { Activity, Cpu, ArrowLeft } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";

const Dashboard = dynamic(() => import("../../components/Dashboard"), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] flex items-center justify-center flex-col gap-4">
      <Activity className="w-8 h-8 text-neon-blue animate-spin" />
      <p className="text-neon-blue font-mono">Initializing AI Models...</p>
    </div>
  )
});

export default function AppDashboardWrapper() {
  return (
    <div className="min-h-screen bg-[#05050a] flex flex-col">
      {/* Navbar */}
      <nav className="w-full p-4 glass-panel border-b border-white/5 flex items-center justify-between z-10 sticky top-0">
        <div className="flex items-center gap-4">
          <Link href="/">
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors group">
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-white" />
            </button>
          </Link>
          <div className="flex items-center gap-2">
            <Cpu className="text-neon-purple w-6 h-6" />
            <span className="font-bold text-lg text-white">SILENT<span className="neon-text-purple">VOICE</span> <span className="text-xs font-mono text-gray-500 border border-gray-700 rounded px-2 py-0.5 ml-2">BETA</span></span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm font-mono text-gray-400">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          SYSTEM ONLINE
        </div>
      </nav>

      {/* Main Layout delegated to Dashboard for client-side state */}
      <main className="flex-1 p-6 flex flex-col max-w-[1600px] w-full mx-auto">
        <Dashboard />
      </main>
    </div>
  );
}
