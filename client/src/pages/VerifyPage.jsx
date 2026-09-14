'use client';

import React, { useState } from 'react';
import AuthLayout from '@/components/auth/AuthLayout';
import OTPVerification from '@/components/auth/OTPVerification';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function VerifyPage({ onVerified, onBackToLogin }) {
  const { user, verifyOTP, sendOTP } = useAuth();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const targetEmail = user?.personal_email || user?.email || 'student@university.edu';

  const handleVerify = async (otpCode) => {
    setError('');
    setLoading(true);
    try {
      await verifyOTP(targetEmail, otpCode);
      showToast('Email verified successfully!', 'success');
      if (onVerified) {
        onVerified();
      } else {
        window.dispatchEvent(new CustomEvent('uconnect:navigate', { detail: 'home' }));
      }
    } catch (err) {
      setError(err.message || 'Invalid or expired verification code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError('');
    try {
      await sendOTP(targetEmail, 'verification');
      showToast('New verification code sent to your email.', 'info');
    } catch (err) {
      setError(err.message || 'Failed to resend verification code.');
    }
  };

  const handleBack = () => {
    if (onBackToLogin) {
      onBackToLogin();
    } else {
      window.dispatchEvent(new CustomEvent('uconnect:navigate', { detail: 'login' }));
    }
  };

  return (
    <AuthLayout>
      <OTPVerification
        email={targetEmail}
        onVerify={handleVerify}
        onResend={handleResend}
        onBack={handleBack}
        loading={loading}
        error={error}
      />
    </AuthLayout>
  );
}
