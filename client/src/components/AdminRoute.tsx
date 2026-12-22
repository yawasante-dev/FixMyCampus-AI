import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/authContextValue";

export function AdminRoute() {
  const { profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <div
          aria-label="Loading"
          className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent"
        />
      </div>
    );
  }

  // No profile: return to login.
  if (!profile) {
    return <Navigate to="/login" replace />;
  }

  // Students cannot access admin pages.
  if (profile.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}