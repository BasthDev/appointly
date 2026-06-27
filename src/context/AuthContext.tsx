import React, { createContext, useContext, useState, useEffect } from 'react';
import { account, databases, DB_ID, COLLECTIONS, ID } from '../lib/appwrite';
import type { AppUser } from '../types';

// ─── Types ────────────────────────────────────────────────────────────────────

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, phone: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: { name?: string; phone?: string }) => Promise<void>;
  updatePassword: (newPassword: string, oldPassword: string) => Promise<void>;
  refreshUser: () => Promise<void>;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextType | null>(null);

// ─── Provider ────────────────────────────────────────────────────────────────

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initUser();
  }, []);

  const initUser = async () => {
    try {
      const currentUser = await account.get();
      setUser(currentUser as unknown as AppUser);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const refreshUser = async () => {
    try {
      const currentUser = await account.get();
      setUser(currentUser as unknown as AppUser);
    } catch {
      setUser(null);
    }
  };

  const login = async (email: string, password: string) => {
    await account.createEmailPasswordSession(email, password);
    const currentUser = await account.get();
    setUser(currentUser as unknown as AppUser);
  };

  const register = async (name: string, email: string, phone: string, password: string) => {
    const createdUser = await account.create(ID.unique(), email, password, name);
    await account.createEmailPasswordSession(email, password);
    await account.updatePrefs({ role: 'customer', phone });

    // Create a user document so admin can list customers
    try {
      await databases.createDocument(DB_ID, COLLECTIONS.USERS, ID.unique(), {
        userId: createdUser.$id,
        name,
        email,
        phone,
        role: 'customer',
      });
    } catch (e) {
      console.warn('Could not create user document:', e);
    }

    const currentUser = await account.get();
    setUser(currentUser as unknown as AppUser);
  };

  const logout = async () => {
    await account.deleteSession('current');
    setUser(null);
  };

  const updateProfile = async (data: { name?: string; phone?: string }) => {
    if (data.name && user && data.name !== user.name) {
      await account.updateName(data.name);
    }
    const updatedPrefs = { ...(user?.prefs || {}) };
    if (data.phone !== undefined) updatedPrefs.phone = data.phone;
    await account.updatePrefs(updatedPrefs);
    await refreshUser();
  };

  const updatePassword = async (newPassword: string, oldPassword: string) => {
    await account.updatePassword(newPassword, oldPassword);
  };

  const isAdmin = user?.prefs?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{ user, loading, isAdmin, login, register, logout, updateProfile, updatePassword, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
