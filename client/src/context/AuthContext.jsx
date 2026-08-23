import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, setAuthToken, getAuthToken } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login'); // 'login' or 'register'

  useEffect(() => {
    async function loadCurrentUser() {
      const token = getAuthToken();
      if (!token) {
        // Auto-login as Aarav for first-time instant experience if needed or allow guest view
        try {
          const res = await api.login({ email: 'aarav.sharma@univ.edu', password: 'password123' });
          if (res.success) {
            setAuthToken(res.data.token);
            setUser(res.data.user);
          }
        } catch {
          // keep as null
        }
        setLoading(false);
        return;
      }

      try {
        const res = await api.getMe();
        if (res.success) {
          setUser(res.data);
        } else {
          setAuthToken(null);
          setUser(null);
        }
      } catch (err) {
        console.error('Failed to load user session:', err);
        setAuthToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadCurrentUser();
  }, []);

  const login = async (email, password) => {
    const res = await api.login({ email, password });
    if (res.success) {
      setAuthToken(res.data.token);
      setUser(res.data.user);
      setIsAuthModalOpen(false);
      return res.data.user;
    }
  };

  const register = async (userData) => {
    const res = await api.register(userData);
    if (res.success) {
      setAuthToken(res.data.token);
      setUser(res.data.user);
      setIsAuthModalOpen(false);
      return res.data.user;
    }
  };

  const logout = () => {
    setAuthToken(null);
    setUser(null);
  };

  const quickLoginAs = async (email) => {
    try {
      const res = await api.login({ email, password: 'password123' });
      if (res.success) {
        setAuthToken(res.data.token);
        setUser(res.data.user);
        return res.data.user;
      }
    } catch (err) {
      console.error('Quick login failed:', err);
    }
  };

  const updateUser = (updatedUser) => {
    setUser(prev => ({ ...prev, ...updatedUser }));
  };

  const openAuthModal = (mode = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        quickLoginAs,
        updateUser,
        isAuthModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
