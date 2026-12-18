import React, { useState } from "react";
import { Lock, Eye, EyeOff, Check, X, Shield, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

export default function SignupStepSecurity({ formData, updateFormData, onNext, onBack, loading = false, error }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { password, confirmPassword } = formData;

  const checks = [
    { label: "8+ characters", ok: password.length >= 8 },
    { label: "Uppercase letter (A-Z)", ok: /[A-Z]/.test(password) },
    { label: "Lowercase letter (a-z)", ok: /[a-z]/.test(password) },
    { label: "Numeric digit (0-9)", ok: /[0-9]/.test(password) },
    { label: "Special character (!@#$)", ok: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
    { label: "Passwords match", ok: Boolean(password && confirmPassword && password === confirmPassword) },
  ];

  const validCount = checks.slice(0, 5).filter((c) => c.ok).length;
  const strength =
    validCount >= 5
      ? { label: "Strong", text: "text-emerald-400", bar: "w-full bg-emerald-500" }
      : validCount >= 3
      ? { label: "Medium", text: "text-amber-400", bar: "w-2/3 bg-amber-500" }
      : { label: "Weak", text: "text-red-400", bar: "w-1/4 bg-red-500" };

  const isFormValid = checks.every((c) => c.ok);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="mb-4">
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Secure your account.</h3>
        <p className="text-xs sm:text-sm text-zinc-400">
          Create a robust password to safeguard your campus profile and messages.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2 animate-shake">
          <X className="w-4 h-4 text-red-500 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => updateFormData({ password: e.target.value })}
                placeholder="Create a strong password"
                autoComplete="new-password"
                className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#171717] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {password.length > 0 && (
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-400 font-medium flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" /> Password Strength:
                </span>
                <span className={`font-bold ${strength.text}`}>{strength.label}</span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full ${strength.bar} transition-all duration-300 rounded-full`} />
              </div>
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
            Confirm Password <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showConfirmPassword ? "text" : "password"}
              required
              value={confirmPassword}
              onChange={(e) => updateFormData({ confirmPassword: e.target.value })}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#171717] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#171717]/60 border border-white/5 space-y-1.5 text-xs text-zinc-400">
        <span className="font-semibold text-zinc-300 text-[11px] uppercase tracking-wider block mb-1">
          Security Requirements:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px]">
          {checks.map((item) => (
            <div key={item.label} className={`flex items-center gap-1.5 ${item.ok ? "text-emerald-400" : "text-zinc-500"}`}>
              {item.ok ? <Check className="w-3.5 h-3.5" /> : <span className="w-3.5 h-3.5 flex items-center justify-center font-mono">â€¢</span>}
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-3">
        <button
          type="button"
          onClick={onBack}
          disabled={loading}
          className="w-1/3 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white font-bold text-sm border border-white/10 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <button
          type="submit"
          disabled={!isFormValid || loading}
          className="flex-1 py-3 px-4 rounded-xl bg-[#C90012] hover:bg-[#A8000D] text-white font-bold text-sm shadow-lg shadow-[#C90012]/20 border border-[#C90012]/40 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Sending Code...</span>
            </>
          ) : (
            <>
              <span>Send 2FA Code</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

