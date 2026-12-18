import React from "react";
import { User, Hash, Mail, ShieldAlert, Phone, ArrowRight } from "lucide-react";

const COUNTRY_CODES = [
  { code: "+91", label: "India (+91)" },
  { code: "+1", label: "USA / Canada (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+61", label: "Australia (+61)" },
  { code: "+65", label: "Singapore (+65)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+49", label: "Germany (+49)" },
];

export default function SignupStepAccount({ formData, updateFormData, onNext, error }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="mb-4">
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Create your UConnect account</h3>
        <p className="text-xs sm:text-sm text-zinc-400">Join your university community.</p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-start gap-2 animate-shake">
          <ShieldAlert className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => updateFormData({ fullName: e.target.value })}
              placeholder="Enter your full name"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#171717] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
            University Roll Number <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
              <Hash className="w-4 h-4" />
            </div>
            <input
              type="text"
              required
              value={formData.rollNumber}
              onChange={(e) => updateFormData({ rollNumber: e.target.value.toUpperCase() })}
              placeholder="e.g. 21CS1001 or 2023CSB042"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#171717] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all font-mono"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              University Email <span className="text-red-500">*</span>
            </label>
            <span className="text-[10px] text-zinc-500">@chitkara.edu.in</span>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              required
              value={formData.universityEmail}
              onChange={(e) => updateFormData({ universityEmail: e.target.value.toLowerCase() })}
              placeholder="student@university.edu"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#171717] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              Personal Email (for 2FA / OTP) <span className="text-red-500">*</span>
            </label>
            <span className="text-[10px] text-red-400 font-medium">OTP Verification</span>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              required
              value={formData.personalEmail}
              onChange={(e) => updateFormData({ personalEmail: e.target.value.toLowerCase() })}
              placeholder="yourpersonal@email.com"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#171717] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-2">
            <select
              value={formData.phoneCountryCode}
              onChange={(e) => updateFormData({ phoneCountryCode: e.target.value })}
              className="w-36 py-2.5 px-2 rounded-xl bg-[#171717] border border-white/10 text-xs text-white focus:outline-none focus:border-red-500 transition-all cursor-pointer"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code} className="bg-[#171717] text-white">
                  {c.label}
                </option>
              ))}
            </select>
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="tel"
                required
                value={formData.phoneNumber}
                onChange={(e) => updateFormData({ phoneNumber: e.target.value })}
                placeholder="9876543210"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#171717] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="w-full py-3 px-4 rounded-xl bg-[#C90012] hover:bg-[#A8000D] text-white font-bold text-sm shadow-lg shadow-[#C90012]/20 border border-[#C90012]/40 flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <span>Continue to Student Details</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}

