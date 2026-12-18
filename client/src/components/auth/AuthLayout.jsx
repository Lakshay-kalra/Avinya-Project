import React from "react";
import { motion } from "framer-motion";
import { SplineScene } from "@/components/ui/spline";
import { Spotlight } from "@/components/ui/spotlight";
import { Sparkles, ShieldCheck, Users, Zap, GraduationCap } from "lucide-react";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen w-full bg-[#111111] text-[#FFFFFF] flex flex-col justify-between relative overflow-hidden selection:bg-[#C90012]/30 selection:text-[#FFFFFF]">
      <div
        className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat transition-opacity duration-700"
        style={{
          backgroundImage: "url('/scenry.jpg'), url('/scenery.jpg')",
          opacity: 0.22,
          filter: "contrast(1.1) brightness(0.85) saturate(1.1)",
        }}
      />
      <div className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-b from-[#111111]/90 via-[#111111]/75 to-[#111111]/95" />

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#171717]/35 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[45vw] h-[45vw] rounded-full bg-[#171717]/80 blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] rounded-full bg-[#C90012]/5 blur-[170px]" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col lg:flex-row w-full max-w-[1560px] mx-auto p-4 sm:p-8 lg:p-12 items-center justify-center gap-8 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-[620px] lg:max-w-[700px] xl:max-w-[760px] flex flex-col justify-center py-4"
        >
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#171717] to-[#171717] border border-[#C90012]/35 flex items-center justify-center shadow-lg shadow-black/40">
                <GraduationCap className="w-6 h-6 text-[#C90012]" />
              </div>
              <span
                className="text-2xl sm:text-3xl font-black tracking-tight text-[#FFFFFF] flex items-center gap-1.5"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                U<span className="text-[#C90012]">Connect</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#C90012] animate-pulse" />
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#CCCCCC] font-medium tracking-wide">
              Your campus. Your community. Your connection.
            </p>
          </div>

          <div className="relative rounded-3xl border border-[#C90012]/15 bg-[#171717]/95 backdrop-blur-xl p-6 sm:p-10 lg:p-11 shadow-2xl shadow-black/80 overflow-hidden">
            <Spotlight className="-top-32 left-10" fill="#C90012" size={350} />
            <div className="relative z-10">{children}</div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-6 text-[11px] sm:text-xs text-[#888888] font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C90012]" /> University Verified Network
            </span>
            <span>â€¢</span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#CCCCCC]" /> End-to-End Encrypted
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="hidden lg:flex flex-1 w-full h-[680px] max-h-[88vh] relative rounded-3xl border border-[#C90012]/15 bg-gradient-to-b from-[#171717]/95 via-[#111111]/90 to-[#171717]/95 backdrop-blur-2xl shadow-2xl overflow-hidden flex-col justify-between p-8"
        >
          <Spotlight className="-top-40 right-20" fill="#C90012" size={400} />

          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#171717] border border-[#C90012]/25 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#C90012]" />
              <span className="text-xs font-semibold text-[#FFFFFF]">Next-Gen Campus Experience</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#CCCCCC]">
              <span className="w-2 h-2 rounded-full bg-[#C90012]" />
              Live Campus Network
            </div>
          </div>

          <div className="absolute inset-0 z-0 flex items-center justify-center">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>

          <div className="relative z-10 mt-auto bg-[#171717]/85 border border-[#C90012]/20 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#171717] border border-[#C90012]/30 flex items-center justify-center text-[#C90012]">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#FFFFFF] uppercase tracking-wider">Campus Pulse</h4>
                <p className="text-[11px] text-[#CCCCCC]">Over 5,000+ active student connections</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#171717] text-[#C90012] border border-[#C90012]/30">
              2026 Academic Hub
            </span>
          </div>
        </motion.div>
      </div>

      <footer className="relative z-10 py-3 text-center text-[11px] text-[#5B615C] border-t border-[#C90012]/10">
        Â© 2026 UConnect Platform Inc. Built exclusively for university students & clubs.
      </footer>
    </div>
  );
}

