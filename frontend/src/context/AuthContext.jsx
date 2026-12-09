import React, { createContext, useState, useEffect } from 'react';
import { api, setTokens, clearTokens, getStoredUser, setStoredUser } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initializeAuth = async () => {
      const storedUser = getStoredUser();
      const accessToken = localStorage.getItem('accessToken');
      
      if (storedUser && accessToken) {
        try {
          // Verify with backend
          const data = await api.get('/api/auth/me');
          if (data.success && data.user) {
            setUser(data.user);
            setStoredUser(data.user);
          }
        } catch (err) {
          console.error('Session validation failed:', err.message);
          // If 401 occurred, our api service will have tried to refresh. 
          // If that failed, tokens were cleared and event fired.
        }
      }
      setLoading(false);
    };

    initializeAuth();

    // Listen for global session expiry events from api.js
    const handleSessionExpired = () => {
      setUser(null);
      setError('Your login session has expired. Please log in again.');
    };

    window.addEventListener('auth_session_expired', handleSessionExpired);
    return () => {
      window.removeEventListener('auth_session_expired', handleSessionExpired);
    };
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.post('/api/auth/login', { email, password });
      if (data.success) {
        setTokens(data.accessToken, data.refreshToken);
        setUser(data.user);
        setStoredUser(data.user);
        return data.user;
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password, role) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.post('/api/auth/register', { name, email, password, role });
      if (data.success) {
        if (role === 'evaluator') {
          // Evaluator starts as pending, no token is issued automatically
          return { pending: true, message: data.message };
        } else {
          // App owner is automatically logged in
          setTokens(data.accessToken, data.refreshToken);
          setUser(data.user);
          setStoredUser(data.user);
          return data.user;
        }
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    const refreshToken = localStorage.getItem('refreshToken');
    try {
      if (refreshToken) {
        await api.post('/api/auth/logout', { refreshToken });
      }
    } catch (err) {
      console.warn('Backend logout failed:', err.message);
    } finally {
      clearTokens();
      setUser(null);
      setError(null);
      setLoading(false);
    }
  };

  const forgotPassword = async (email) => {
    setError(null);
    try {
      await api.post('/api/auth/forgot-password', { email });
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const resetPassword = async (token, newPassword) => {
    setError(null);
    try {
      await api.post('/api/auth/reset-password', { token, newPassword });
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      error,
      login,
      register,
      logout,
      forgotPassword,
      resetPassword,
      clearError,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};
