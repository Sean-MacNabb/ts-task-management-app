// Shares login state between Login.tsx and App.tsx so the dashboard can be gated
import { createContext, useContext, useState, type ReactNode } from "react";
import type { AppUser } from "./types";

// Shape of everything the auth context exposes to consuming components
interface AuthContextType {
  isAuthenticated: boolean;
  user: AppUser | undefined;
  login: (name: string, email: string) => void;
  logout: () => void;
}

// The actual context object — undefined until AuthProvider sets it
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider — holds the real auth state and logic
export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<AppUser | undefined>(undefined);

  function login(name: string, email: string) {
    const mockUser: AppUser = {
      name,
      email,
      picture: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}`,
    };
    setUser(mockUser);
    setIsAuthenticated(true);
  }

  function logout() {
    setUser(undefined);
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook — same pattern as useTasks()
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}