import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { User } from "../types";
import { authAPI } from "../services/api";
import {
  getToken,
  setToken,
  removeToken,
  isTokenValid,
  getUserIdFromToken,
} from "../utils/auth";

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (token && isTokenValid(token)) {
      const userId = getUserIdFromToken();
      if (userId) {
        // In a real app, you might want to fetch user details from the API
        setUser({ id: userId, username: "admin" }); // Simplified
      }
    }
    setLoading(false);
  }, []);

  const login = async (username: string, password: string) => {
    const response = await authAPI.login({ username, password });
    setToken(response.token);
    setUser(response.user);
  };

  const register = async (username: string, password: string) => {
    const response = await authAPI.register({ username, password });
    setToken(response.token);
    setUser(response.user);
  };

  const logout = () => {
    removeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
