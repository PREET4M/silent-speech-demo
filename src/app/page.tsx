"use client";

import { motion } from "framer-motion";
import { MicOff, Activity, ShieldAlert, ChevronRight } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";

// Fix for Spline infinite fetch loop in Next.js
const Spline = dynamic(() => import('@splinetool/react-spline'), { 
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-transparent" />
});

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05050a] overflow-hidden flex flex-col relative">
      {/* Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-neon-purple/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-neon-blue/20 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Spline 3D Scene */}
      <div className="absolute inset-0 z-0 opacity-60">
        <Spline scene="https://prod.spline.design/phdtcjnBdziKObOy/scene.splinecode" />
      </div>
      
      {/* Navbar */}
      <nav className="w-full p-6 flex justify-between items-center z-10 glass-panel border-b border-white/5">
        <div className="flex items-center gap-2">
          <MicOff className="text-neon-blue w-6 h-6" />
          <span className="font-bold text-xl tracking-wider text-white">SILENT<span className="neon-text-blue">VOICE</span></span>
        </div>
        <Link href="/app">
          <button className="px-6 py-2 rounded-full bg-white/5 border border-neon-blue/50 text-neon-blue hover:bg-neon-blue/10 transition-all duration-300 font-medium">
            Launch App
          </button>
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 z-10 text-center mt-12 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 tracking-tight">
            Speak Without <span className="neon-text-purple bg-clip-text text-transparent bg-gradient-to-r from-neon-purple to-neon-blue">A Sound</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Next-generation Lip Reading AI. Instantly decode silent speech into text using advanced computer vision and real-time neural networks.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/app">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-transparent neon-border rounded-full text-neon-blue font-bold tracking-wide flex items-center gap-2 overflow-hidden"
              >
                <div className="absolute inset-0 bg-neon-blue/10 group-hover:bg-neon-blue/20 transition-all" />
                Start Real-Time Demo
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 max-w-6xl w-full"
        >
          <FeatureCard 
            icon={<Activity className="w-8 h-8 text-neon-blue" />}
            title="Real-Time Tracking"
            desc="MediaPipe-powered 468-point face mesh precisely maps your lip movements instantly."
          />
          <FeatureCard 
            icon={<ShieldAlert className="w-8 h-8 text-neon-purple" />}
            title="Complete Privacy"
            desc="No audio recorded. Everything is processed directly on your device using WebGL."
          />
          <FeatureCard 
            icon={<MicOff className="w-8 h-8 text-neon-pink" />}
            title="Smart Predictions"
            desc="Advanced algorithms suggest the most likely words with confidence scores."
          />
        </motion.div>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="glass-panel p-8 rounded-2xl flex flex-col items-start text-left hover:border-white/20 transition-all duration-300 group">
      <div className="p-3 rounded-lg bg-white/5 mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{desc}</p>
    </div>
  );
}
