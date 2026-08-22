import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('cinevista_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [role, setRole] = useState(() => {
    return localStorage.getItem('cinevista_role') || 'GUEST';
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check current session
    api.getCurrentUser().then((res) => {
      if (res.authenticated && res.user) {
        setUser(res.user);
        setRole(res.role || 'CUSTOMER');
      }
    }).catch(() => {});
  }, []);

  const login = async (username, password) => {
    setLoading(true);
    try {
      const res = await api.login({ username, password });
      if (res.success) {
        setUser(res.user);
        setRole(res.role || 'CUSTOMER');
        localStorage.setItem('cinevista_user', JSON.stringify(res.user));
        localStorage.setItem('cinevista_role', res.role || 'CUSTOMER');
        return { success: true, role: res.role };
      }
      return { success: false, message: res.message || 'Login failed' };
    } catch (err) {
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      const res = await api.register(formData);
      return res;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.logout();
    } finally {
      setUser(null);
      setRole('GUEST');
      localStorage.removeItem('cinevista_user');
      localStorage.removeItem('cinevista_role');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated: !!user,
        isAdmin: ['THEATER_MANAGER', 'MARKETING_MANAGER', 'USER_MANAGER'].includes(role),
        loading,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
