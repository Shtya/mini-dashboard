import React, { createContext, useState, useEffect, useCallback } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user')) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  const login = useCallback(email => {
    // مثال بسيط: توليد توكن مزيف + اسم المستخدم
    const fakeToken = Math.random().toString(36).slice(2);
    const u = { email, token: fakeToken, name: email.split('@')[0] };
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
