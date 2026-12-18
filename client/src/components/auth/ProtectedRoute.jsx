import React from 'react';
import { useAuth } from '@/context/AuthContext';
import LoginPage from '@/pages/LoginPage';
import { Loader2, GraduationCap } from 'lucide-react';

export default function ProtectedRoute({ children, fallback }) {
  const { user, loading, openAuthModal } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-[#07090e] flex flex-col items-center justify-center text-white">
        <div className="relative mb-4 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full border-2 border-red-500/20 border-t-red-600 animate-spin flex items-center justify-center" />
          <div className="absolute inset-0 flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-red-500 animate-pulse" />
          </div>
        </div>
        <h4 className="text-base font-bold text-white tracking-wide mb-1">UConnect</h4>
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

