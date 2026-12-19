import React from 'react';
import { useAuth } from '@/context/AuthContext';
import LoginPage from '@/pages/LoginPage';
import AviniqLogo from '@/components/common/AviniqLogo';

export default function ProtectedRoute({ children, fallback }) {
  const { user, loading, openAuthModal } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-[#07090e] flex flex-col items-center justify-center text-white">
        <div className="mb-4 animate-pulse">
          <AviniqLogo size="md" tone="dark" showTagline={true} />
        </div>
        <p className="text-xs text-zinc-400 font-medium">Verifying campus session...</p>
      </div>
    );
  }

  if (!user) {
    if (fallback) return fallback;
    return <LoginPage />;
  }

  return children;
}


