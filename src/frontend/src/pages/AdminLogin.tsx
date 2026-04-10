import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import { Layout } from "../components/Layout";
import { Spinner } from "../components/ui/Spinner";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, currentUser, isAdmin } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser && isAdmin) {
      navigate({ to: "/admin" });
    }
  }, [currentUser, isAdmin, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      showToast("Welcome back, Admin!", "success");
      navigate({ to: "/admin" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Login failed";
      // Always show a clean generic message for security
      setError("Invalid admin credentials. Please try again.");
      showToast(msg, "error");
    }
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            data-ocid="admin-login-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to main site
          </Link>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg mx-auto mb-4">
              <Lock className="h-8 w-8" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Admin Portal
            </h1>
            <p className="text-muted-foreground mt-2 text-sm">
              Restricted access — administrators only
            </p>
          </div>

          {/* Form card */}
          <form
            onSubmit={handleSubmit}
            className="bg-card border border-border rounded-2xl p-8 shadow-elevated space-y-5"
          >
            {error && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive"
                data-ocid="admin-login-error"
              >
                <Lock className="h-4 w-4 mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-email"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-ocid="admin-login-email"
                className="input-field w-full"
                placeholder="admin@skylineretreats.com"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-ocid="admin-login-password"
                className="input-field w-full"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !email || !password}
              data-ocid="admin-login-submit"
              className="btn-primary w-full py-3 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Spinner size="sm" />
                  Signing in…
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  Sign in to Admin Portal
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Regular user?{" "}
            <Link
              to="/login"
              className="text-primary hover:underline font-medium"
            >
              Go to User Login
            </Link>
          </p>
        </div>
      </div>
    </Layout>
  );
}
