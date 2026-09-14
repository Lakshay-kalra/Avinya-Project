'use client';

import React, { useState } from 'react';
import { Lock, Eye, EyeOff, Check, X, Shield, ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';

interface SignupStepSecurityProps {
  formData: {
    password: string;
    confirmPassword: string;
  };
  updateFormData: (data: Partial<SignupStepSecurityProps['formData']>) => void;
  onNext: () => void;
  onBack: () => void;
  loading?: boolean;
  error?: string;
}

export default function SignupStepSecurity({
  formData,
  updateFormData,
  onNext,
  onBack,
  loading = false,
  error
}: SignupStepSecurityProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { password, confirmPassword } = formData;

  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const isMatch = password && confirmPassword && password === confirmPassword;

  const validCount = [hasMinLength, hasUppercase, hasLowercase, hasNumber, hasSpecial].filter(Boolean).length;

  let strengthLabel = 'Weak';
  let strengthColor = 'bg-red-500 text-red-400';
  let strengthWidth = 'w-1/4 bg-red-500';

  if (validCount >= 5) {
    strengthLabel = 'Strong';
    strengthColor = 'bg-emerald-500 text-emerald-400';
    strengthWidth = 'w-full bg-emerald-500';
  } else if (validCount >= 3) {
    strengthLabel = 'Medium';
    strengthColor = 'bg-amber-500 text-amber-400';
    strengthWidth = 'w-2/3 bg-amber-500';
  }

  const isFormValid = validCount === 5 && isMatch;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="mb-4">
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Secure your account.
        </h3>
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
        {/* Password Field */}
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
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => updateFormData({ password: e.target.value })}
                placeholder="Create a strong password"
                autoComplete="new-password"
                className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#141a27] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Strength Bar */}
          {password.length > 0 && (
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-400 font-medium flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" /> Password Strength:
                </span>
                <span className={`font-bold ${strengthColor.split(' ')[1]}`}>
                  {strengthLabel}
                </span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full ${strengthWidth} transition-all duration-300 rounded-full`} />
              </div>
            </div>
          )}
        </div>

        {/* Confirm Password Field */}
        <div>
          <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
            Confirm Password <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => updateFormData({ confirmPassword: e.target.value })}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#141a27] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Password Requirements Checklist */}
      <div className="p-3 rounded-xl bg-[#141a27]/60 border border-white/5 space-y-1.5 text-xs text-zinc-400">
        <span className="font-semibold text-zinc-300 text-[11px] uppercase tracking-wider block mb-1">
          Security Requirements:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px]">
          <div className={`flex items-center gap-1.5 ${hasMinLength ? 'text-emerald-400' : 'text-zinc-500'}`}>
            {hasMinLength ? <Check className="w-3.5 h-3.5" /> : <span className="w-3.5 h-3.5 flex items-center justify-center font-mono">•</span>}
            <span>8+ characters</span>
          </div>
          <div className={`flex items-center gap-1.5 ${hasUppercase ? 'text-emerald-400' : 'text-zinc-500'}`}>
            {hasUppercase ? <Check className="w-3.5 h-3.5" /> : <span className="w-3.5 h-3.5 flex items-center justify-center font-mono">•</span>}
            <span>Uppercase letter (A-Z)</span>
          </div>
          <div className={`flex items-center gap-1.5 ${hasLowercase ? 'text-emerald-400' : 'text-zinc-500'}`}>
            {hasLowercase ? <Check className="w-3.5 h-3.5" /> : <span className="w-3.5 h-3.5 flex items-center justify-center font-mono">•</span>}
            <span>Lowercase letter (a-z)</span>
          </div>
          <div className={`flex items-center gap-1.5 ${hasNumber ? 'text-emerald-400' : 'text-zinc-500'}`}>
            {hasNumber ? <Check className="w-3.5 h-3.5" /> : <span className="w-3.5 h-3.5 flex items-center justify-center font-mono">•</span>}
            <span>Numeric digit (0-9)</span>
          </div>
          <div className={`flex items-center gap-1.5 ${hasSpecial ? 'text-emerald-400' : 'text-zinc-500'}`}>
            {hasSpecial ? <Check className="w-3.5 h-3.5" /> : <span className="w-3.5 h-3.5 flex items-center justify-center font-mono">•</span>}
            <span>Special character (!@#$)</span>
          </div>
          <div className={`flex items-center gap-1.5 ${isMatch ? 'text-emerald-400' : 'text-zinc-500'}`}>
            {isMatch ? <Check className="w-3.5 h-3.5" /> : <span className="w-3.5 h-3.5 flex items-center justify-center font-mono">•</span>}
            <span>Passwords match</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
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
          className="flex-1 py-3 px-4 rounded-xl bg-[#A7C6B8] hover:bg-[#C2DDD0] text-[#0F1310] font-bold text-sm shadow-lg shadow-[#A7C6B8]/20 border border-[#A7C6B8]/40 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#0F1310]" />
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
