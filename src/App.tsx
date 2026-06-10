import { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { isFirebaseConfigured } from "./services/firebase";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import { UserRole } from "./types";

function AppContent() {
  const { currentUser, loading } = useAuth();
  
  // Custom router state
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    // If there is a hash or matching path on load, we can use it
    const hash = window.location.hash.replace("#", "");
    if (["/", "/login", "/register", "/dashboard"].includes(hash)) {
      return hash;
    }
    return "/";
  });

  // Keep navigation details like initial roles or parameters across page transitions
  const [navParams, setNavParams] = useState<any>({});

  // Sync state router to URL hash so back buttons work and users can copy link
  useEffect(() => {
    window.location.hash = currentRoute;
  }, [currentRoute]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (["/", "/login", "/register", "/dashboard"].includes(hash)) {
        setCurrentRoute(hash);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // ROUTE REDIRECT GATE:
  // "Unauthorized users must automatically redirect to: /login"
  useEffect(() => {
    if (!loading) {
      if (currentRoute === "/dashboard" && !currentUser) {
        setCurrentRoute("/login");
      } else if (currentUser && (currentRoute === "/login" || currentRoute === "/register")) {
        setCurrentRoute("/dashboard");
      }
    }
  }, [currentUser, loading, currentRoute]);

  const handleNavigate = (route: string, params: any = {}) => {
    setNavParams(params);
    setCurrentRoute(route);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center font-sans">
        <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
        <p className="text-sm text-slate-500 font-semibold tracking-wide animate-pulse">กำลังตรวจสอบสิทธิ์...</p>
      </div>
    );
  }

  // Active Screen Rendering Manager
  const renderRoute = () => {
    switch (currentRoute) {
      case "/":
        return (
          <LandingPage 
            onNavigate={handleNavigate} 
            isFirebaseConnected={isFirebaseConfigured} 
          />
        );
      case "/login":
        return (
          <LoginPage 
            onNavigate={handleNavigate} 
            initialRole={navParams?.role as UserRole} 
          />
        );
      case "/register":
        return (
          <RegisterPage 
            onNavigate={handleNavigate} 
            initialRole={navParams?.role as UserRole} 
          />
        );
      case "/dashboard":
        if (!currentUser) return null; // redirect handled in useEffect
        return (
          <DashboardPage 
            onNavigate={(route) => handleNavigate(route)} 
          />
        );
      default:
        return (
          <LandingPage 
            onNavigate={handleNavigate} 
            isFirebaseConnected={isFirebaseConfigured} 
          />
        );
    }
  };

  return <>{renderRoute()}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
