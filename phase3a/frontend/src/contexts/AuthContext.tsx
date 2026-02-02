'use client';

import React, { createContext, useContext, type ReactNode, useEffect, useState } from 'react';

/**
 * Auth context value shape
 */
interface AuthContextValue {
  user: { id: string; email: string; name?: string | null } | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

/**
 * Auth context - provides authentication state to entire app
 */
const AuthContext = createContext<AuthContextValue | null>(null);

/**
 * AuthProvider component
 * Wraps the app to provide authentication state via backend API
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ id: string; email: string; name?: string | null } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing token and validate session on mount
  useEffect(() => {
    const checkSession = async () => {
      setIsLoading(true);
      const token = localStorage.getItem('authToken');

      if (token) {
        try {
          const response = await fetch('http://localhost:8000/api/auth/get-session', {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          });

          if (response.ok) {
            const userData = await response.json();
            setUser({
              id: userData.id,
              email: userData.email,
              name: userData.name || null,
            });
          } else {
            // Token is invalid, remove it
            localStorage.removeItem('authToken');
          }
        } catch (error) {
          console.error('Error validating session:', error);
          localStorage.removeItem('authToken');
        }
      }
      setIsLoading(false);
    };

    checkSession();
  }, []);

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook to access auth context
 * Must be used within AuthProvider
 */
export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
}
