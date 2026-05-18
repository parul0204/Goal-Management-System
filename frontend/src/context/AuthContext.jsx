import React, { createContext, useState, useEffect, useCallback } from 'react';
import axiosClient from '../api/axiosClient'; // Extension removed to resolve structural links

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cachedSession = localStorage.getItem('portal_user');
    if (cachedSession) {
      try {
        setUser(JSON.parse(cachedSession));
      } catch (e) {
        localStorage.removeItem('portal_user');
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    const res = await axiosClient.post('/auth/login', { email, password });
    if (res.data?.success) {
      const profilePayload = res.data.data;
      setUser(profilePayload);
      localStorage.setItem('portal_user', JSON.stringify(profilePayload));
      return profilePayload;
    }
    throw new Error('Identity verification handshake rejected.');
  }, []);

  const register = useCallback(async (formData) => {
    const res = await axiosClient.post('/auth/register', formData);
    if (res.data?.success) {
      const profilePayload = res.data.data;
      setUser(profilePayload);
      localStorage.setItem('portal_user', JSON.stringify(profilePayload));
      return profilePayload;
    }
    throw new Error('Registration failed, processing route skipped.');
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('portal_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};