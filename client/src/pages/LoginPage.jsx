'use client';

import React, { useState } from 'react';
import AuthLayout from '@/components/auth/AuthLayout';
import LoginForm from '@/components/auth/LoginForm';
import ForgotPasswordModal from '@/components/auth/ForgotPasswordModal';
import { useToast } from '@/context/ToastContext';

export default function LoginPage({
  onNavigateToSignup,
  onLoginSuccess
}) {
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const { showToast } = useToast();

  const handleSuccess = () => {
    showToast('Welcome back to UConnect!', 'success');
    if (onLoginSuccess) {
      onLoginSuccess();
    } else {
      window.dispatchEvent(new CustomEvent('uconnect:navigate', { detail: 'home' }));
    }
  };

  const handleSwitchToSignup = () => {
    if (onNavigateToSignup) {
      onNavigateToSignup();
    } else {
      window.dispatchEvent(new CustomEvent('uconnect:navigate', { detail: 'signup' }));
    }
  };

  return (
    <>
      <AuthLayout>
        <LoginForm
          onSwitchToSignup={handleSwitchToSignup}
          onForgotPassword={() => setIsForgotModalOpen(true)}
          onSuccess={handleSuccess}
        />
      </AuthLayout>

      <ForgotPasswordModal
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
        onSuccess={() => {
          setIsForgotModalOpen(false);
          showToast('You may now sign in with your new password.', 'success');
        }}
      />
    </>
  );
}
