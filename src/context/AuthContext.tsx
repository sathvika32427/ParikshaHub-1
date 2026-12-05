import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { apiFetch, setAuthToken, type AuthUser, type UserRole } from '../lib/api';

interface AuthResponse {
  token: string;
  user: AuthUser;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  lastCorrelationId: string | null;
  setLastCorrelationId: (id: string | null) => void;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (input: {
    email: string;
    phone: string;
    fullName: string;
    dob: string;
    password: string;
  }) => Promise<AuthUser>;
  demoLogin: (role: UserRole, departmentId?: string) => Promise<AuthUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [lastCorrelationId, setLastCorrelationId] = useState<string | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    const { data, correlationId } = await apiFetch<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    setAuthToken(data.token);
    setUser(data.user);
    if (correlationId) setLastCorrelationId(correlationId);
    return data.user;
  }, []);

  const register = useCallback(
    async (input: { email: string; phone: string; fullName: string; dob: string; password: string }) => {
      const { data, correlationId } = await apiFetch<AuthResponse>('/api/auth/register', {
        method: 'POST',
        body: input,
      });
      setAuthToken(data.token);
      setUser(data.user);
      if (correlationId) setLastCorrelationId(correlationId);
      return data.user;
    },
    [],
  );

  const demoLogin = useCallback(async (role: UserRole, departmentId?: string) => {
    const { data, correlationId } = await apiFetch<AuthResponse>('/api/auth/demo-login', {
      method: 'POST',
      body: { role, departmentId },
    });
    setAuthToken(data.token);
    setUser(data.user);
    if (correlationId) setLastCorrelationId(correlationId);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    setAuthToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        lastCorrelationId,
        setLastCorrelationId,
        login,
        register,
        demoLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
