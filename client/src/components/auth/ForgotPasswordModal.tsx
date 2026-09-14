'use client';

import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, KeyRound, ArrowRight, ArrowLeft, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import Modal from '@/components/common/Modal';
import { useAuth } from '@/context/AuthContext';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ForgotPasswordModal({
  isOpen,
  onClose,
  onSuccess
}: ForgotPasswordModalProps) {
  const { forgotPassword, resetPassword } = useAuth();

  const [step, setStep] = useState<'request' | 'reset' | 'done'>('request');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [devOtp, setDevOtp] = useState('');

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please provide a valid university or personal email address.');
      return;
    }

    setLoading(true);
    try {
      const res = await forgotPassword(email.trim().toLowerCase());
      if (res?.data?.dev_otp) {
        setDevOtp(res.data.dev_otp);
      }
      setStep('reset');
    } catch (err: any) {
      setError(err.message || 'Failed to process password reset.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (otp.length !== 6) {
      setError('Please enter the 6-digit verification code.');
      return;
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email.trim().toLowerCase(), otp.trim(), newPassword);
      setStep('done');
    } catch (err: any) {
      setError(err.message || 'Failed to reset password. Check your verification code.');
    } finally {
      setLoading(false);
    }
  };

  const handleModalClose = () => {
    setStep('request');
    setEmail('');
    setOtp('');
    setNewPassword('');
    setConfirmPassword('');
    setError('');
    setDevOtp('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleModalClose}
      title={
        step === 'request'
          ? 'Recover Your Account'
          : step === 'reset'
          ? 'Set New Password'
          : 'Password Reset Successful'
      }
      maxWidth="460px"
    >
      <div className="p-1">
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2 animate-shake">
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {devOtp && step === 'reset' && (
          <div className="mb-4 p-2.5 rounded-xl bg-red-600/10 border border-red-500/30 text-center text-xs text-red-300">
            <span className="text-[10px] text-zinc-400 uppercase font-mono block">Dev Reset OTP:</span>
            <span className="font-mono font-bold tracking-widest text-sm text-white">{devOtp}</span>
          </div>
        )}

        {step === 'request' && (
          <form onSubmit={handleRequestSubmit} className="space-y-4">
            <p className="text-xs text-zinc-400">
              Enter your registered university email or personal 2FA email. We'll dispatch a 6-digit recovery code.
            </p>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                Registered Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu or personal@email.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#141a27] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-[#A7C6B8] hover:bg-[#C2DDD0] text-[#0F1310] font-bold text-sm shadow-lg shadow-[#A7C6B8]/20 border border-[#A7C6B8]/40 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Dispatching Code...</span>
                </>
              ) : (
                <>
                  <span>Send Recovery Code</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {step === 'reset' && (
          <form onSubmit={handleResetSubmit} className="space-y-4">
            <p className="text-xs text-zinc-400">
              Enter the 6-digit code sent to <span className="text-white font-semibold">{email}</span> and your new password.
            </p>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                6-Digit Recovery Code
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 482196"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#141a27] border border-white/10 text-sm text-white placeholder-zinc-500 font-mono tracking-widest focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                New Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#141a27] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#141a27] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep('request')}
                className="w-1/3 py-2.5 px-3 rounded-xl bg-white/5 text-zinc-300 hover:text-white font-bold text-xs border border-white/10 flex items-center justify-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#A7C6B8] hover:bg-[#C2DDD0] text-[#0F1310] font-bold text-xs shadow-lg shadow-[#A7C6B8]/20 border border-[#A7C6B8]/40 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0F1310]" /> : <span>Update Password</span>}
              </button>
            </div>
          </form>
        )}

        {step === 'done' && (
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Password Updated!</h4>
              <p className="text-xs text-zinc-400 mt-1">
                Your password has been successfully reset. You can now log in with your new credentials.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                handleModalClose();
                onSuccess();
              }}
              className="w-full py-3 px-4 rounded-xl bg-[#A7C6B8] hover:bg-[#C2DDD0] text-[#0F1310] font-bold text-sm shadow-lg shadow-[#A7C6B8]/20 border border-[#A7C6B8]/40 cursor-pointer"
            >
              Proceed to Sign In
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
