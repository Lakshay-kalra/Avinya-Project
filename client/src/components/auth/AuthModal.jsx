import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import ForgotPasswordModal from './ForgotPasswordModal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, authModalMode } = useAuth();
  const { showToast } = useToast();

  const [mode, setMode] = useState(authModalMode || 'login');
  const [isForgotOpen, setIsForgotOpen] = useState(false);

  useEffect(() => {
    if (authModalMode) {
      setMode(authModalMode);
    }
  }, [authModalMode]);

  const handleLoginSuccess = () => {
    showToast('Welcome back to UConnect!', 'success');
    closeAuthModal();
  };

  const handleSignupSuccess = () => {
    showToast('Registration complete! Welcome to UConnect.', 'success');
    closeAuthModal();
  };

  return (
    <>
      <Modal
        isOpen={isAuthModalOpen && !isForgotOpen}
        onClose={closeAuthModal}
        title={mode === 'login' ? 'Sign In to UConnect' : 'Join the Campus Network'}
        maxWidth={mode === 'login' ? 'min(94vw, 640px)' : 'min(96vw, 920px)'}
      >
        <div className="p-2 sm:p-4 md:p-6 relative overflow-hidden rounded-2xl">
          {/* Subtle scenery background inside modal */}
          <div
            className="absolute inset-0 pointer-events-none bg-cover bg-center rounded-2xl"
            style={{
              backgroundImage: "url('/scenry.jpg'), url('/scenery.jpg')",
              opacity: 0.18,
              filter: 'contrast(1.1) brightness(0.9)'
            }}
          />
          <div className="relative z-10">
            {mode === 'login' ? (
              <LoginForm
                onSwitchToSignup={() => setMode('signup')}
                onForgotPassword={() => setIsForgotOpen(true)}
                onSuccess={handleLoginSuccess}
              />
            ) : (
              <SignupForm
                onSwitchToLogin={() => setMode('login')}
                onSuccess={handleSignupSuccess}
              />
            )}
          </div>
        </div>
      </Modal>

      <ForgotPasswordModal
        isOpen={isForgotOpen}
        onClose={() => setIsForgotOpen(false)}
        onSuccess={() => {
          setIsForgotOpen(false);
          setMode('login');
          showToast('Password updated! You may now sign in.', 'success');
        }}
      />
    </>
  );
}

