'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Mail, ShieldCheck, ArrowRight, RotateCw, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';

interface OTPVerificationProps {
  email: string;
  onVerify: (otp: string) => Promise<void>;
  onResend: () => Promise<void>;
  onBack: () => void;
  loading?: boolean;
  error?: string;
  devOtp?: string;
}

export default function OTPVerification({
  email,
  onVerify,
  onResend,
  onBack,
  loading = false,
  error = '',
  devOtp
}: OTPVerificationProps) {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState<number>(60);
  const [resending, setResending] = useState<boolean>(false);
  const [localError, setLocalError] = useState<string>('');

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Focus the first input box upon mounting
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  // Countdown timer for OTP resend
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const handleChange = (index: number, value: string) => {
    setLocalError('');
    // Only accept numbers
    const cleanVal = value.replace(/\D/g, '').slice(-1);
    const newDigits = [...digits];
    newDigits[index] = cleanVal;
    setDigits(newDigits);

    // Auto-advance to next input box if a digit was entered
    if (cleanVal && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!digits[index] && index > 0) {
        // Jump back and clear previous
        const newDigits = [...digits];
        newDigits[index - 1] = '';
        setDigits(newDigits);
        inputRefs.current[index - 1]?.focus();
      } else {
        const newDigits = [...digits];
        newDigits[index] = '';
        setDigits(newDigits);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    setLocalError('');
    const pastedData = e.clipboardData.getData('text').trim().replace(/\D/g, '').slice(0, 6);
    if (!pastedData) return;

    const newDigits = [...digits];
    for (let i = 0; i < 6; i++) {
      newDigits[i] = pastedData[i] || '';
    }
    setDigits(newDigits);

    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = digits.join('');
    if (otpCode.length !== 6) {
      setLocalError('Please enter all 6 digits of the verification code.');
      return;
    }
    await onVerify(otpCode);
  };

  const handleResendClick = async () => {
    if (countdown > 0 || resending) return;
    setResending(true);
    setLocalError('');
    try {
      await onResend();
      setCountdown(60);
      setDigits(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } catch (err: any) {
      setLocalError(err.message || 'Failed to resend verification code.');
    } finally {
      setResending(false);
    }
  };

  const displayError = error || localError;

  return (
    <form onSubmit={handleFormSubmit} className="space-y-5">
      {/* Heading */}
      <div className="text-center mb-2">
        <div className="w-12 h-12 rounded-2xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 mx-auto mb-3 shadow-lg shadow-red-600/20">
          <Mail className="w-6 h-6" />
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Verify your email
        </h3>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xs mx-auto">
          We've sent a 6-digit verification code to
        </p>
        <p className="text-xs sm:text-sm font-semibold text-white mt-0.5 break-all">
          {email}
        </p>
      </div>

      {/* Development OTP Banner */}
      {devOtp && (
        <div className="p-2.5 rounded-xl bg-red-600/10 border border-red-500/30 text-center text-xs text-red-300">
          <span className="text-[10px] text-zinc-400 block uppercase font-mono">Dev Auto-Detected OTP:</span>
          <span className="font-mono font-bold tracking-widest text-sm text-white">{devOtp}</span>
        </div>
      )}

      {/* Error Alert */}
      {displayError && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2 animate-shake">
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
          <span>{displayError}</span>
        </div>
      )}

      {/* 6-Digit OTP Box Inputs */}
      <div className="flex justify-center items-center gap-2 sm:gap-3 py-2">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className={`w-11 h-13 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold font-mono rounded-xl bg-[#141a27] border text-white transition-all duration-150 focus:outline-none ${
              digit
                ? 'border-red-500 bg-red-600/10 ring-2 ring-red-500/20'
                : 'border-white/10 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
            }`}
          />
        ))}
      </div>

      {/* Countdown and Resend Controls */}
      <div className="text-center pt-1">
        {countdown > 0 ? (
          <p className="text-xs text-zinc-400 font-medium">
            Resend code in <span className="text-red-400 font-bold font-mono">00:{countdown < 10 ? `0${countdown}` : countdown}</span>
          </p>
        ) : (
          <button
            type="button"
            onClick={handleResendClick}
            disabled={resending}
            className="text-xs text-red-400 hover:text-red-300 font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RotateCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
            <span>Resend verification code</span>
          </button>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-2">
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
          disabled={loading || digits.join('').length !== 6}
          className="flex-1 py-3 px-4 rounded-xl bg-[#A7C6B8] hover:bg-[#C2DDD0] text-[#0F1310] font-bold text-sm shadow-lg shadow-[#A7C6B8]/20 border border-[#A7C6B8]/40 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#0F1310]" />
              <span>Verifying & Creating...</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4" />
              <span>Verify & Create Account</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
