import type { ReactNode } from "react";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  User,
  Bell,
  LogOut,
  ClipboardList,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/authContextValue";
import { BrandLogo, Button, ThemeToggle } from "./ui";

interface DashboardLayoutProps {
  title: string;
  children: ReactNode;
}

const studentNavItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/dashboard/report-issue", label: "Report", icon: PlusCircle },
  { to: "/dashboard/reports", label: "My Reports", icon: FileText },
  { to: "/dashboard/profile", label: "Profile", icon: User },
];

const adminNavItems = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/reports", label: "All Reports", icon: ClipboardList },
  { to: "/admin/profile", label: "Profile", icon: User },
];

function getInitials(name?: string, email?: string) {
  if (name && name.trim()) {
    const parts = name.trim().split(/\s+/);
    return parts
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("");
  }

  return (email?.[0] ?? "S").toUpperCase();
}

export function DashboardLayout({ title, children }: DashboardLayoutProps) {
  const { user, profile, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isAdmin = profile?.role === "admin";
  const navItems = isAdmin ? adminNavItems : studentNavItems;

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out");
    navigate("/login");
  };

  const displayName =
    profile?.full_name ||
    (user?.user_metadata?.full_name as string | undefined) ||
    (isAdmin ? "Administrator" : "Student");

  const displayInstitution =
    profile?.institution ||
    (user?.user_metadata?.institution as string | undefined) ||
    "Your Campus";

  const initials = getInitials(displayName, user?.email);

  return (
    <div className="flex min-h-screen bg-cream text-ink">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-cream-card p-6 md:flex">
        <BrandLogo />

        <div className="mt-12">
          <p className="mb-3 text-xs font-medium text-ink-subtle">
            {isAdmin ? "Administration" : "Menu"}
          </p>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.to;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3 border-l-2 py-2 pl-3 text-sm transition-colors duration-150 ${
                    isActive
                      ? "border-accent font-medium text-accent"
                      : "border-transparent text-ink-muted hover:text-ink"
                  }`}
                >
                  <Icon size={16} strokeWidth={1.5} />
                  {item.label === "Report" ? "Report an Issue" : item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto rounded-ui border border-line bg-cream p-4">
          <p className="text-sm font-medium text-ink">
            {isAdmin ? "Campus administration" : "Campus upkeep"}
          </p>

          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
            {isAdmin
              ? "Monitor and manage campus maintenance reports."
              : "Each submitted report is routed directly to campus maintenance."}
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 pb-20 md:pb-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-cream/95 px-6 py-4 backdrop-blur-sm lg:px-10">
          <div className="flex items-center gap-4">
            <div className="md:hidden">
              <BrandLogo />
            </div>

            <div className="hidden md:block">
              <h1 className="text-base font-medium text-ink">{title}</h1>
              <p className="text-xs text-ink-muted">
                {displayInstitution}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <button
              type="button"
              className="rounded-ui border border-line p-2 text-ink-muted transition-colors duration-150 hover:border-ink hover:text-ink"
              aria-label="Notifications"
            >
              <Bell size={16} strokeWidth={1.5} />
            </button>

            <Link
              to={isAdmin ? "/admin/profile" : "/dashboard/profile"}
              className="flex h-8 w-8 items-center justify-center rounded-ui bg-ink text-xs font-medium text-cream transition-opacity duration-150 hover:opacity-85"
              title={displayName}
            >
              {initials}
            </Link>

            <Button
              type="button"
              variant="outline"
              onClick={handleSignOut}
              className="px-3 py-1.5 text-xs"
              title="Sign out"
            >
              <LogOut size={14} strokeWidth={1.5} />
              <span className="hidden sm:inline">Sign out</span>
            </Button>
          </div>
        </header>

        <div className="mx-auto max-w-6xl p-6 lg:p-10">
          {children}
        </div>
      </main>

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream-card md:hidden"
      >
        <div className="grid grid-cols-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] transition-colors duration-150 ${
                  isActive
                    ? "font-medium text-accent"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 h-0.5 w-8 bg-accent"
                  />
                )}

                <Icon size={18} strokeWidth={1.5} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}