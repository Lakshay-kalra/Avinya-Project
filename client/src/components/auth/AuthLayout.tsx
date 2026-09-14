'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SplineScene } from '@/components/ui/spline';
import { Spotlight } from '@/components/ui/spotlight';
import { Sparkles, ShieldCheck, Users, Zap, GraduationCap } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full bg-[#0F1310] text-[#EDF0EF] flex flex-col justify-between relative overflow-hidden selection:bg-[#A7C6B8]/30 selection:text-[#EDF0EF]">
      {/* Scenery Background Image (Subtly visible) */}
      <div
        className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat transition-opacity duration-700"
        style={{
          backgroundImage: "url('/scenry.jpg'), url('/scenery.jpg')",
          opacity: 0.22,
          filter: 'contrast(1.1) brightness(0.85) saturate(1.1)'
        }}
      />

      {/* Dark Vignette & Gradient Overlay to keep text and inputs crisp */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-b from-[#0F1310]/90 via-[#0F1310]/75 to-[#0F1310]/95"
      />

      {/* Background Ambience & Spotlights */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#1D3028]/35 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[45vw] h-[45vw] rounded-full bg-[#121B17]/80 blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] rounded-full bg-[#A7C6B8]/5 blur-[170px]" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row w-full max-w-[1560px] mx-auto p-4 sm:p-8 lg:p-12 items-center justify-center gap-8 lg:gap-14">
        {/* Left Column: Auth Forms */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-[620px] lg:max-w-[700px] xl:max-w-[760px] flex flex-col justify-center py-4"
        >
          {/* UConnect Brand Header */}
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1D3028] to-[#121B17] border border-[#A7C6B8]/35 flex items-center justify-center shadow-lg shadow-black/40">
                <GraduationCap className="w-6 h-6 text-[#A7C6B8]" />
              </div>
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#EDF0EF] flex items-center gap-1.5" style={{ fontFamily: 'var(--font-heading)' }}>
                U<span className="text-[#A7C6B8]">Connect</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#A7C6B8] animate-pulse"></span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#999F9D] font-medium tracking-wide">
              Your campus. Your community. Your connection.
            </p>
          </div>

          {/* Form Card Container */}
          <div className="relative rounded-3xl border border-[#A7C6B8]/15 bg-[#121B17]/95 backdrop-blur-xl p-6 sm:p-10 lg:p-11 shadow-2xl shadow-black/80 overflow-hidden">
            <Spotlight className="-top-32 left-10" fill="#A7C6B8" size={350} />
            <div className="relative z-10">
              {children}
            </div>
          </div>

          {/* Subtle Security Badge */}
          <div className="mt-6 flex items-center justify-center gap-6 text-[11px] sm:text-xs text-[#7A8D85] font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#A7C6B8]" /> University Verified Network
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#999F9D]" /> End-to-End Encrypted
            </span>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Spline Experience (Desktop & Tablet) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="hidden lg:flex flex-1 w-full h-[680px] max-h-[88vh] relative rounded-3xl border border-[#A7C6B8]/15 bg-gradient-to-b from-[#121B17]/95 via-[#0F1310]/90 to-[#121B17]/95 backdrop-blur-2xl shadow-2xl overflow-hidden flex-col justify-between p-8"
        >
          <Spotlight className="-top-40 right-20" fill="#A7C6B8" size={400} />

          {/* Top 3D Header overlay */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1D3028] border border-[#A7C6B8]/25 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#A7C6B8]" />
              <span className="text-xs font-semibold text-[#EDF0EF]">Next-Gen Campus Experience</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#999F9D]">
              <span className="w-2 h-2 rounded-full bg-[#A7C6B8]"></span>
              Live Campus Network
            </div>
          </div>

          {/* 3D Spline Canvas */}
          <div className="absolute inset-0 z-0 flex items-center justify-center">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>

          {/* Bottom Floating Stats Pill */}
          <div className="relative z-10 mt-auto bg-[#121B17]/85 border border-[#A7C6B8]/20 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1D3028] border border-[#A7C6B8]/30 flex items-center justify-center text-[#A7C6B8]">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#EDF0EF] uppercase tracking-wider">Campus Pulse</h4>
                <p className="text-[11px] text-[#999F9D]">Over 5,000+ active student connections</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#1D3028] text-[#A7C6B8] border border-[#A7C6B8]/30">
              2026 Academic Hub
            </span>
          </div>
        </motion.div>
      </div>

      {/* Footer copyright */}
      <footer className="relative z-10 py-3 text-center text-[11px] text-[#5B615C] border-t border-[#A7C6B8]/10">
        © 2026 UConnect Platform Inc. Built exclusively for university students & clubs.
      </footer>
    </div>
  );
}
