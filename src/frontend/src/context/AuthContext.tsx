import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { useBackend } from "../hooks/useBackend";
import type { User } from "../types";
import { UserRole } from "../types";

interface AuthContextValue {
  currentUser: User | null;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (
    email: string,
    password: string,
    fullName: string,
    phone: string,
  ) => Promise<void>;
  refreshProfile: () => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { actor } = useBackend();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(
    async (email: string, password: string) => {
      if (!actor) throw new Error("Backend not ready");
      setIsLoading(true);
      setError(null);
      try {
        const result = await actor.loginUser(email, password);
        if (result.__kind__ === "ok") {
          setCurrentUser(result.ok);
        } else {
          setError(result.err);
          throw new Error(result.err);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [actor],
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    setError(null);
  }, []);

  const register = useCallback(
    async (
      email: string,
      password: string,
      fullName: string,
      phone: string,
    ) => {
      if (!actor) throw new Error("Backend not ready");
      setIsLoading(true);
      setError(null);
      try {
        const result = await actor.registerUser(
          email,
          password,
          fullName,
          phone,
        );
        if (result.__kind__ === "ok") {
          setCurrentUser(result.ok);
        } else {
          setError(result.err);
          throw new Error(result.err);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [actor],
  );

  const refreshProfile = useCallback(async () => {
    if (!actor) return;
    const result = await actor.getMyProfile();
    if (result.__kind__ === "ok") {
      setCurrentUser(result.ok);
    }
  }, [actor]);

  const isAdmin = currentUser?.role === UserRole.Admin;

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAdmin,
        isLoading,
        login,
        logout,
        register,
        refreshProfile,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
