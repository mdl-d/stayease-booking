import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import { LayoutDashboard, LogOut, Menu, Settings, User, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Rooms", to: "/rooms" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { currentUser, isAdmin, logout } = useAuth();
  const location = useLocation();

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border shadow-subtle">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
          data-ocid="nav-logo"
        >
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-display font-bold text-lg transition-smooth group-hover:scale-105">
            S
          </div>
          <span className="font-display font-bold text-xl text-foreground">
            StayEase
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {navLinks.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              data-ocid={`nav-${label.toLowerCase()}`}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-smooth",
                isActive(to)
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted hover:text-primary",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Auth */}
        <div className="hidden md:flex items-center gap-3">
          {currentUser ? (
            <div className="relative">
              <button
                type="button"
                data-ocid="user-menu-trigger"
                aria-expanded={userMenuOpen}
                aria-haspopup="true"
                onClick={() => setUserMenuOpen((v) => !v)}
                className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-muted transition-smooth"
              >
                <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                  {currentUser.fullName.charAt(0).toUpperCase()}
                </div>
                <span className="max-w-[120px] truncate">
                  {currentUser.fullName}
                </span>
              </button>

              {userMenuOpen && (
                <>
                  {/* biome-ignore lint/a11y/useKeyWithClickEvents: dropdown close on backdrop click */}
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setUserMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute right-0 top-full mt-1 w-48 bg-card border border-border rounded-lg shadow-elevated-hover z-20 py-1 animate-fade-in">
                    <Link
                      to="/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      data-ocid="user-menu-dashboard"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      My Dashboard
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setUserMenuOpen(false)}
                        data-ocid="user-menu-admin"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      >
                        <Settings className="h-4 w-4" />
                        Admin Panel
                      </Link>
                    )}
                    <div className="border-t border-border my-1" />
                    <button
                      type="button"
                      onClick={handleLogout}
                      data-ocid="user-menu-logout"
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-destructive hover:bg-muted transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                data-ocid="nav-login"
                className="px-4 py-2 rounded-md text-sm font-medium text-foreground hover:bg-muted transition-smooth"
              >
                Login
              </Link>
              <Link
                to="/register"
                data-ocid="nav-signup"
                className="btn-accent text-sm"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          data-ocid="mobile-menu-toggle"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 rounded-md text-foreground hover:bg-muted transition-smooth"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card animate-slide-up">
          <nav
            className="container mx-auto px-4 py-3 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-md text-sm font-medium transition-smooth",
                  isActive(to)
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted",
                )}
              >
                {label}
              </Link>
            ))}
            <div className="border-t border-border mt-2 pt-2">
              {currentUser ? (
                <>
                  <div className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>{currentUser.fullName}</span>
                  </div>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-4 py-3 rounded-md text-sm text-foreground hover:bg-muted"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      handleLogout();
                      setMobileOpen(false);
                    }}
                    className="flex items-center gap-2 w-full px-4 py-3 rounded-md text-sm text-destructive hover:bg-muted"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2 px-2 py-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary text-sm text-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="btn-accent text-sm text-center"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
