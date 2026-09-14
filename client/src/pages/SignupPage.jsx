'use client';

import React from 'react';
import AuthLayout from '@/components/auth/AuthLayout';
import SignupForm from '@/components/auth/SignupForm';
import { useToast } from '@/context/ToastContext';

export default function SignupPage({
  onNavigateToLogin,
  onSignupSuccess
}) {
  const { showToast } = useToast();

  const handleSuccess = () => {
    showToast('Registration successful! Welcome to the UConnect university network.', 'success');
    if (onSignupSuccess) {
      onSignupSuccess();
    } else {
      window.dispatchEvent(new CustomEvent('uconnect:navigate', { detail: 'home' }));
    }
  };

  const handleSwitchToLogin = () => {
    if (onNavigateToLogin) {
      onNavigateToLogin();
    } else {
      window.dispatchEvent(new CustomEvent('uconnect:navigate', { detail: 'login' }));
    }
  };

  return (
    <AuthLayout>
      <SignupForm
        onSwitchToLogin={handleSwitchToLogin}
        onSuccess={handleSuccess}
      />
    </AuthLayout>
  );
}
