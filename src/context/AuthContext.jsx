// src/context/AuthContext.jsx
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [usuario, setUsuario] = useState(localStorage.getItem('usuario') || null);

  const login = (nuevoToken, rolUsuario) => {
    localStorage.setItem('token', nuevoToken);
    localStorage.setItem('usuario', rolUsuario);
    setToken(nuevoToken);
    setUsuario(rolUsuario);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setToken(null);
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ token, usuario, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}