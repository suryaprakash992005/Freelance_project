import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '../types';
import { mockFreelancers, mockClients } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  login: (email: string, _password: string, role: UserRole) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('fh-user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email: string, _password: string, role: UserRole): Promise<void> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    const mockUser = role === 'freelancer'
      ? mockFreelancers[0]
      : mockClients[0];
    const loggedInUser: User = { ...mockUser, email, role };
    setUser(loggedInUser);
    localStorage.setItem('fh-user', JSON.stringify(loggedInUser));
  };

  const register = async (data: RegisterData): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newUser: User = {
      id: `user_${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role,
      joinedAt: new Date().toISOString(),
      isVerified: false,
    };
    setUser(newUser);
    localStorage.setItem('fh-user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fh-user');
  };

  const switchRole = (role: UserRole) => {
    if (!user) return;
    const updated = { ...user, role };
    setUser(updated);
    localStorage.setItem('fh-user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{
      user,
      role: user?.role ?? null,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      switchRole,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
