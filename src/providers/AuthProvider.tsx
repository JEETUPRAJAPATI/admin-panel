import React, { createContext, useContext, useEffect } from 'react';
import { useAuthStore } from '../stores';
import { tokenManager } from '../services/api';
import { Permission } from '../types';

interface AuthContextType {
  isAuthenticated: boolean;
  user: any;
  login: (credentials: any) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, isLoading, login: storeLogin, logout: storeLogout, setLoading } = useAuthStore();

  // Initialize auth state from stored tokens
  useEffect(() => {
    const token = tokenManager.getToken();
    const refreshToken = tokenManager.getRefreshToken();

    if (token && refreshToken && !isAuthenticated) {
      // For demo, restore user from localStorage
      const storedUser = localStorage.getItem('demo-user');
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          storeLogin(user, token, refreshToken);
        } catch (error) {
          console.error('Error restoring user:', error);
          tokenManager.clearAll();
        }
      }
    }
    setLoading(false);
  }, [isAuthenticated, setLoading, storeLogin]);

  const login = async (credentials: { email: string; password: string }) => {
    setLoading(true);
    try {
      // 🎭 DEMO AUTHENTICATION - Dummy credentials
      const DEMO_CREDENTIALS = {
        email: 'admin@demo.com',
        password: 'demo123',
        phone: '+1234567890'
      };

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Check dummy credentials
      const isValidEmail = credentials.email === DEMO_CREDENTIALS.email && credentials.password === DEMO_CREDENTIALS.password;
      const isValidPhone = credentials.email === DEMO_CREDENTIALS.phone && credentials.password === DEMO_CREDENTIALS.password;
      
      if (!isValidEmail && !isValidPhone) {
        throw new Error('❌ Invalid credentials! Try:\n📧 Email: admin@demo.com\n🔑 Password: demo123\n📱 Phone: +1234567890');
      }

      // Mock successful response with demo user
      const demoUser = {
        id: '1',
        email: DEMO_CREDENTIALS.email,
        firstName: 'Demo',
        lastName: 'Admin',
        role: 'admin' as const,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        phone: DEMO_CREDENTIALS.phone,
        permissions: [Permission.MANAGE_STAFF, Permission.VIEW_REPORTS, Permission.MANAGE_PAYMENTS, Permission.CREATE_PROPERTY, Permission.UPDATE_PROPERTY, Permission.DELETE_PROPERTY],
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const demoTokens = {
        accessToken: 'demo-jwt-token-' + Date.now(),
        refreshToken: 'demo-refresh-token-' + Date.now()
      };
      
      // Store tokens and user data
      tokenManager.setToken(demoTokens.accessToken);
      tokenManager.setRefreshToken(demoTokens.refreshToken);
      localStorage.setItem('demo-user', JSON.stringify(demoUser));
      
      // Update store
      storeLogin(demoUser, demoTokens.accessToken, demoTokens.refreshToken);

      console.log('🎉 Demo login successful!', demoUser);
    } catch (error) {
      console.error('❌ Demo login error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    tokenManager.clearAll();
    localStorage.removeItem('demo-user');
    storeLogout();
    console.log('👋 Demo logout successful!');
  };

  const value = {
    isAuthenticated,
    user,
    login,
    logout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}