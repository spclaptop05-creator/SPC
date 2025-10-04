import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { apiRequest } from "./queryClient";

interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  sessionId: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { username: string; email: string; password: string; fullName: string; phone?: string }) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedSessionId = localStorage.getItem("sessionId");
    const storedUser = localStorage.getItem("user");
    
    if (storedSessionId && storedUser) {
      setSessionId(storedSessionId);
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || "Login failed");
    }

    setUser(data.user);
    setSessionId(data.sessionId);
    localStorage.setItem("sessionId", data.sessionId);
    localStorage.setItem("user", JSON.stringify(data.user));
  };

  const register = async (userData: { username: string; email: string; password: string; fullName: string; phone?: string }) => {
    const response = await apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || "Registration failed");
    }

    setUser(data.user);
    setSessionId(data.sessionId);
    localStorage.setItem("sessionId", data.sessionId);
    localStorage.setItem("user", JSON.stringify(data.user));
  };

  const logout = async () => {
    if (sessionId) {
      try {
        await apiRequest("/api/auth/logout", { method: "POST" });
      } catch (error) {
        console.error("Logout failed:", error);
      }
    }
    setUser(null);
    setSessionId(null);
    localStorage.removeItem("sessionId");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, sessionId, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
