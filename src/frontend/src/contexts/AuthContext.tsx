import { createContext, useContext, useState, ReactNode } from 'react';
import { Principal } from '@icp-sdk/core/principal';

interface User {
  principal: Principal;
  email?: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (principal: Principal, credentials: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (principal: Principal, credentials: string): Promise<boolean> => {
    // Placeholder for future authentication implementation
    // This will integrate with the backend authenticateUser method
    console.log('Login placeholder - will integrate with backend');
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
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
