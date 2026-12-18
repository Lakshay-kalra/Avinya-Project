import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const DEMO_USERS = [
  { label: "Alex (Demo)", email: "alex.doe@university.edu" },
  { label: "Aarav (Lead)", email: "aarav.sharma@univ.edu" },
  { label: "Ananya (AI)", email: "ananya.deshmukh@univ.edu" },
];

export default function LoginForm({ onSwitchToSignup, onForgotPassword, onSuccess }) {
  const { login, quickLoginAs } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      return setError("Please provide your university email and password.");
    }
    setLoading(true);
    try {
      await login(email.trim(), password, rememberMe);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message || "Incorrect email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async (demoEmail) => {
    setError("");
    setLoading(true);
    try {
      await quickLoginAs(demoEmail);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err?.message || "Demo login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-1.5">Welcome back.</h2>
        <p className="text-xs sm:text-sm text-zinc-400">Stay connected with your campus community.</p>
      </div>

      {error && (
        <div className="mb-5 p-3.5 rounded-xl bg-[#57492F]/40 border border-[#E58C60]/40 flex items-start gap-3 text-[#E58C60] text-xs sm:text-sm animate-shake">
          <AlertCircle className="w-4 h-4 text-[#E58C60] mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#CCCCCC] uppercase tracking-wider mb-1.5">
            University Email or Roll Number
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#888888]">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@university.edu or 21CS1001"
              autoComplete="username"
              className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-xl bg-[#111111] border border-[#C90012]/15 text-sm sm:text-base text-[#FFFFFF] placeholder-[#5B615C] focus:outline-none focus:border-[#C90012] focus:ring-2 focus:ring-[#C90012]/20 transition-all duration-200"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-[#CCCCCC] uppercase tracking-wider">Password</label>
            {onForgotPassword && (
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-xs text-[#C90012] hover:text-[#A8000D] transition-colors font-medium cursor-pointer"
              >
                Forgot password?
              </button>
            )}
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#888888]">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="w-full pl-10 pr-11 py-3 sm:py-3.5 rounded-xl bg-[#111111] border border-[#C90012]/15 text-sm sm:text-base text-[#FFFFFF] placeholder-[#5B615C] focus:outline-none focus:border-[#C90012] focus:ring-2 focus:ring-[#C90012]/20 transition-all duration-200"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#CCCCCC] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded bg-[#111111] border-[#C90012]/20 text-[#171717] focus:ring-[#C90012]/30 accent-[#C90012] cursor-pointer"
            />
            <span className="text-xs sm:text-sm text-[#CCCCCC] font-medium">Remember me for 30 days</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 sm:py-4 px-4 rounded-xl bg-[#C90012] hover:bg-[#A8000D] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#C90012]/20 hover:shadow-[#C90012]/35 border border-[#C90012]/40 flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-60 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Signing you in...</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-white/10 text-center">
        <p className="text-xs text-[#CCCCCC] font-medium">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToSignup}
            className="text-[#C90012] hover:text-[#A8000D] font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
          >
            Create your UConnect account â†’
          </button>
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-[#888888] uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#C90012]" /> Fast Demo Personas
          </span>
          <span className="text-[10px] text-[#5B615C]">Dev Mode</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {DEMO_USERS.map((demo) => (
            <button
              key={demo.email}
              type="button"
              disabled={loading}
              onClick={() => handleQuickDemo(demo.email)}
              className="px-2 py-1.5 rounded-lg bg-white/5 hover:bg-[#171717] border border-white/10 hover:border-[#C90012]/30 text-[11px] font-medium text-[#CCCCCC] hover:text-[#FFFFFF] transition-all text-center truncate cursor-pointer"
            >
              {demo.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

