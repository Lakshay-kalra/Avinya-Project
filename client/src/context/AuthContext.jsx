import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api, setAuthToken, getAuthToken } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [authError, setAuthError] = useState(null);

  const loadCurrentUser = useCallback(async () => {
    const token = getAuthToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const res = await api.getMe();
      if (res.success && res.data) {
        setUser(res.data);
      } else {
        setAuthToken(null);
        setUser(null);
      }
    } catch (err) {
      console.warn('Session verification notice:', err.message);
      setAuthToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCurrentUser();
  }, [loadCurrentUser]);

  const login = async (email, password, rememberMe = false) => {
    setAuthError(null);
    const res = await api.login({ email, password, remember_me: rememberMe });
    if (res.success && res.data) {
      setAuthToken(res.data.token);
      setUser(res.data.user);
      setIsAuthModalOpen(false);
      return res.data.user;
    }
    throw new Error(res.message || 'Login failed');
  };

  const register = async (userData) => {
    setAuthError(null);
    const res = await api.register(userData);
    if (res.success && res.data) {
      setAuthToken(res.data.token);
      setUser(res.data.user);
      setIsAuthModalOpen(false);
      return res.data.user;
    }
    throw new Error(res.message || 'Registration failed');
  };

  const sendOTP = async (email, type = 'registration') => {
    setAuthError(null);
    const res = await api.sendOTP({ email, type });
    return res;
  };

  const verifyOTP = async (email, otp) => {
    setAuthError(null);
    const res = await api.verifyOTP({ email, otp });
    return res;
  };

  const forgotPassword = async (email) => {
    setAuthError(null);
    const res = await api.forgotPassword({ email });
    return res;
  };

  const resetPassword = async (email, otp, newPassword) => {
    setAuthError(null);
    const res = await api.resetPassword({ email, otp, new_password: newPassword });
    return res;
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch {
      // ignore
    } finally {
      setAuthToken(null);
      setUser(null);
    }
  };

  const quickLoginAs = async (email) => {
    setAuthError(null);
    try {
      const res = await api.login({ email, password: 'password123' });
      if (res.success && res.data) {
        setAuthToken(res.data.token);
        setUser(res.data.user);
        setIsAuthModalOpen(false);
        return res.data.user;
      }
    } catch (err) {
      console.error('Quick login failed:', err);
      throw err;
    }
  };

  const updateUser = (updatedUser) => {
    setUser(prev => ({ ...prev, ...updatedUser }));
  };

  const openAuthModal = (mode = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
    setAuthError(null);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setAuthError(null);
  };

  const clearAuthError = () => setAuthError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        loading,
        login,
        register,
        sendOTP,
        verifyOTP,
        forgotPassword,
        resetPassword,
        logout,
        quickLoginAs,
        updateUser,
        isAuthModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        authError,
        clearAuthError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
