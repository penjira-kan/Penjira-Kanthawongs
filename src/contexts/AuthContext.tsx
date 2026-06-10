import React, { createContext, useContext, useEffect, useState } from "react";
import { UserRole } from "../types";
import { api } from "../services/firebase";

interface AuthContextType {
  currentUser: any;
  userRole: UserRole | null;
  loading: boolean;
  logout: () => Promise<void>;
  authType: "Email Account" | "Anonymous Account" | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [authType, setAuthType] = useState<"Email Account" | "Anonymous Account" | null>(null);

  useEffect(() => {
    // Persistent listener ofauth state change
    const unsubscribe = api.onAuthStateChanged((user: any) => {
      if (user) {
        setCurrentUser(user);
        setUserRole(user.role || "student");
        setAuthType(user.isAnonymous ? "Anonymous Account" : "Email Account");
      } else {
        setCurrentUser(null);
        setUserRole(null);
        setAuthType(null);
      }
      setLoading(false);
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const logout = async () => {
    setLoading(true);
    try {
      await api.logout();
    } catch (error) {
      console.error("Logout error: ", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, userRole, loading, logout, authType }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
