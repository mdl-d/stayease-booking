import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { Spinner } from "../components/ui/Spinner";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, currentUser } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (currentUser) {
    navigate({ to: "/dashboard" });
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      await login(email, password);
      showToast("Welcome back!", "success");
      navigate({ to: "/dashboard" });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Login failed. Please check your credentials.";
      setErrorMsg(msg);
    }
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-8rem)] flex items-start justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Logo & Heading */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary shadow-md mx-auto mb-4">
              <span className="font-display font-bold text-2xl text-primary-foreground">
                S
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Welcome Back
            </h1>
            <p className="text-muted-foreground mt-1.5">
              Sign in to your StayEase account
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-card border border-border rounded-2xl p-7 shadow-elevated">
            {errorMsg && (
              <div
                className="bg-destructive/10 border border-destructive/30 text-destructive text-sm rounded-lg px-4 py-3 mb-5"
                data-ocid="login-error"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrorMsg("");
                  }}
                  data-ocid="login-email"
                  className="input-field w-full"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPw ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrorMsg("");
                    }}
                    data-ocid="login-password"
                    className="input-field w-full pr-11"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    aria-label={showPw ? "Hide password" : "Show password"}
                    onClick={() => setShowPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-0.5"
                  >
                    {showPw ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  data-ocid="login-remember"
                  className="h-4 w-4 rounded border-border text-primary focus:ring-primary/50"
                />
                <span className="text-sm text-foreground">Remember me</span>
              </label>

              {/* Primary Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                data-ocid="login-submit"
                className="btn-primary w-full py-3 text-base font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? <Spinner size="sm" /> : "Sign In"}
              </button>
            </form>

            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs text-muted-foreground">
                <span className="bg-card px-3">or</span>
              </div>
            </div>

            {/* Internet Identity Button */}
            <button
              type="button"
              onClick={() =>
                showToast("Internet Identity login coming soon!", "info")
              }
              data-ocid="login-internet-identity"
              className="w-full py-3 border-2 border-border rounded-md text-sm font-medium text-foreground hover:border-primary/40 hover:bg-primary/5 transition-smooth flex items-center justify-center gap-2.5"
            >
              <ShieldCheck className="h-4 w-4 text-primary" />
              Login with Internet Identity
            </button>
          </div>

          {/* Footer Links */}
          <div className="space-y-3 mt-5 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-primary hover:underline font-semibold"
                data-ocid="login-register-link"
              >
                Sign up free
              </Link>
            </p>
            <p className="text-sm text-muted-foreground">
              <Link
                to="/admin/login"
                className="text-muted-foreground hover:text-foreground hover:underline transition-colors"
                data-ocid="login-admin-link"
              >
                Admin? Login here →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
