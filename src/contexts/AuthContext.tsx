'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { AuthContextType, AuthState, LoginCredentials, User } from '@/types/auth';
import { notifications } from '@mantine/notifications';

// Mock users for demonstration
const mockUsers = [
  {
    id: '1',
    name: 'HR Admin',
    email: 'hr@example.com',
    password: 'password',
    role: 'hr'
  },
  {
    id: '2',
    name: 'Visitor User',
    email: 'visitor@example.com',
    password: 'password',
    role: 'visitor'
  }
];

const initialAuthState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>(initialAuthState);

  const login = async (credentials: LoginCredentials): Promise<void> => {
    setAuthState(prev => ({ ...prev, isLoading: true }));
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user = mockUsers.find(
        u => u.email === credentials.email && 
             u.password === credentials.password && 
             u.role === credentials.role
      );
      
      if (!user) {
        throw new Error('Invalid credentials');
      }
      
      // Extract user data without password
      const { password: _, ...userWithoutPassword } = user;
      
      setAuthState({
        user: userWithoutPassword as User,
        isAuthenticated: true,
        isLoading: false
      });
      
      notifications.show({
        title: 'Login bem-sucedido',
        message: `Bem-vindo de volta, ${userWithoutPassword.name}!`,
        color: 'green'
      });
      
    } catch (error) {
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false
      });
      
      notifications.show({
        title: 'Falha no login',
        message: error instanceof Error ? error.message : 'Ocorreu um erro durante o login',
        color: 'red'
      });
    }
  };

  const logout = () => {
    setAuthState(initialAuthState);
    notifications.show({
      title: 'Sessão encerrada',
      message: 'Você saiu com sucesso',
      color: 'blue'
    });
  };

  return (
    <AuthContext.Provider value={{ authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
