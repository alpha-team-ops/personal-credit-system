'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, AuthContextType } from './types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'credit_system_user';
const STORAGE_USERS_KEY = 'credit_system_users';

// Demo user for testing
const DEMO_USER: User = {
  id: 'user-1',
  email: 'user@example.com',
  fullName: 'John Doe',
  phone: '+62812345678',
  address: 'Jakarta, Indonesia',
  identityNumber: '3173051234567890',
  emergencyContact: 'Jane Doe',
  emergencyContactPhone: '+62812345679',
  totalAssets: 50000000,
  totalDebt: 15000000,
  createdAt: new Date('2024-01-15'),
  updatedAt: new Date('2024-05-04'),
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem(STORAGE_KEY);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simulate API call with delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Demo credentials
      if (email === 'user@example.com' && password === 'password123') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_USER));
        setUser(DEMO_USER);
      } else {
        // Check registered users
        const usersData = localStorage.getItem(STORAGE_USERS_KEY);
        const users: Record<string, User & { password: string }> = usersData
          ? JSON.parse(usersData)
          : {};

        const userEntry = Object.values(users).find((u) => u.email === email);
        if (userEntry && userEntry.password === password) {
          const { password: _, ...userWithoutPassword } = userEntry;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(userWithoutPassword));
          setUser(userWithoutPassword);
        } else {
          throw new Error('Invalid email or password');
        }
      }
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: Partial<User> & { password: string }) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Check if user already exists
      const usersData = localStorage.getItem(STORAGE_USERS_KEY);
      const users: Record<string, User & { password: string }> = usersData
        ? JSON.parse(usersData)
        : {};

      if (Object.values(users).some((u) => u.email === userData.email)) {
        throw new Error('Email already registered');
      }

      // Create new user
      const newUser: User & { password: string } = {
        id: `user-${Date.now()}`,
        email: userData.email || '',
        fullName: userData.fullName || '',
        phone: userData.phone,
        dateOfBirth: userData.dateOfBirth,
        address: userData.address,
        identityNumber: userData.identityNumber,
        emergencyContact: userData.emergencyContact,
        emergencyContactPhone: userData.emergencyContactPhone,
        totalAssets: 0,
        totalDebt: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
        password: userData.password,
      };

      users[newUser.id] = newUser;
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));

      // Auto login after registration
      const { password: _, ...userWithoutPassword } = newUser;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userWithoutPassword));
      setUser(userWithoutPassword);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  const updateProfile = async (userData: Partial<User>) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 300));

      if (!user) throw new Error('No user logged in');

      const updatedUser: User = {
        ...user,
        ...userData,
        updatedAt: new Date(),
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
      setUser(updatedUser);

      // Also update registered users if exists
      const usersData = localStorage.getItem(STORAGE_USERS_KEY);
      if (usersData) {
        const users: Record<string, User & { password: string }> = JSON.parse(usersData);
        if (users[user.id]) {
          users[user.id] = { ...users[user.id], ...updatedUser };
          localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
        }
      }
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
