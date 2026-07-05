import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({
    name: '',
    role: '',
    email: '',
    avatarUrl: ''
  });

  const login = (payload) => {
    let role = 'User';
    let name = 'Demo User';
    let email = 'user@ticketsys.com';

    if (typeof payload === 'string') {
      role = payload;
    } else if (typeof payload === 'object' && payload !== null) {
      role = payload.role || 'User';
      name = payload.name || 'Demo User';
      email = payload.email || 'user@ticketsys.com';
    }

    if (role === 'Support') {
      name = payload?.name || 'Support Agent';
      email = payload?.email || 'support@ticketsys.com';
    } else if (role === 'Admin') {
      name = payload?.name || 'System Admin';
      email = payload?.email || 'admin@ticketsys.com';
    }

    setUser({
      name,
      role,
      email,
      avatarUrl: ''
    });
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser({ name: '', role: '', email: '', avatarUrl: '' });
  };

  const updateUser = (newData) => {
    setUser(prev => ({ ...prev, ...newData }));
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
