import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { Spinner } from "../components/ui/Spinner";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

type Strength = "weak" | "medium" | "strong";

function getPasswordStrength(pw: string): Strength {
  if (pw.length < 6) return "weak";
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return "weak";
  if (score <= 3) return "medium";
  return "strong";
}

const strengthConfig: Record<
  Strength,
  { label: string; color: string; bars: number }
> = {
  weak: { label: "Weak", color: "bg-destructive", bars: 1 },
  medium: { label: "Medium", color: "bg-accent", bars: 2 },
  strong: { label: "Strong", color: "bg-green-500", bars: 3 },
};

function PasswordStrengthBar({ password }: { password: string }) {
  if (!password) return null;
  const strength = getPasswordStrength(password);
  const { label, color, bars } = strengthConfig[strength];
  return (
    <div className="mt-2" data-ocid="register-strength">
      <div className="flex gap-1 mb-1">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${n <= bars ? color : "bg-muted"}`}
          />
        ))}
      </div>
      <p
        className={`text-xs font-medium ${strength === "weak" ? "text-destructive" : strength === "medium" ? "text-accent" : "text-green-600"}`}
      >
        Password strength: {label}
      </p>
    </div>
  );
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading, currentUser } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (currentUser) {
    navigate({ to: "/dashboard" });
    return null;
  }

  const update = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (form.password.length < 8) {
      setErrorMsg("Password must be at least 8 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setErrorMsg("Passwords do not match.");
      return;
    }
    if (!acceptTerms) {
      setErrorMsg("Please accept the terms and conditions to continue.");
      return;
    }

    try {
      await register(form.email, form.password, form.fullName, form.phone);
      showToast("Account created! Welcome to StayEase.", "success");
      navigate({ to: "/dashboard" });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again.";
      setErrorMsg(msg);
    }
  };

  const passwordsMatch = form.confirm && form.password === form.confirm;
  const passwordsMismatch = form.confirm && form.password !== form.confirm;

  return (
    <Layout>
      <div className="min-h-[calc(100vh-8rem)] flex items-start justify-center py-10 px-4">
        <div className="w-full max-w-md">
          {/* Logo & Heading */}
          <div className="text-center mb-7">
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary shadow-md mx-auto mb-4">
              <span className="font-display font-bold text-2xl text-primary-foreground">
                S
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Create Account
            </h1>
            <p className="text-muted-foreground mt-1.5">
              Join thousands of happy StayEase guests
            </p>
          </div>

          {/* Registration Card */}
          <div className="bg-card border border-border rounded-2xl p-7 shadow-elevated">
            {errorMsg && (
              <div
                className="bg-destructive/10 border border-destructive/30 text-destructive text-sm rounded-lg px-4 py-3 mb-5"
                data-ocid="register-error"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                  data-ocid="register-name"
                  className="input-field w-full"
                  placeholder="Jane Smith"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  data-ocid="register-email"
                  className="input-field w-full"
                  placeholder="you@example.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  data-ocid="register-phone"
                  className="input-field w-full"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type={showPw ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={form.password}
                    onChange={(e) => update("password", e.target.value)}
                    data-ocid="register-password"
                    className="input-field w-full pr-11"
                    placeholder="Min. 8 characters"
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
                <PasswordStrengthBar password={form.password} />
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirm"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirm"
                    type={showConfirm ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    value={form.confirm}
                    onChange={(e) => update("confirm", e.target.value)}
                    data-ocid="register-confirm"
                    className={`input-field w-full pr-11 ${
                      passwordsMismatch
                        ? "border-destructive focus:ring-destructive/40"
                        : passwordsMatch
                          ? "border-green-400 focus:ring-green-400/40"
                          : ""
                    }`}
                    placeholder="Repeat your password"
                  />
                  <button
                    type="button"
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                    onClick={() => setShowConfirm((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-0.5"
                  >
                    {showConfirm ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {passwordsMismatch && (
                  <p className="text-destructive text-xs mt-1">
                    Passwords do not match.
                  </p>
                )}
                {passwordsMatch && (
                  <p className="text-green-600 text-xs mt-1">
                    Passwords match ✓
                  </p>
                )}
              </div>

              {/* Terms checkbox */}
              <label className="flex items-start gap-2.5 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  data-ocid="register-terms"
                  className="h-4 w-4 rounded border-border text-primary focus:ring-primary/50 mt-0.5 flex-shrink-0"
                />
                <span className="text-sm text-muted-foreground leading-relaxed">
                  I agree to the{" "}
                  <button
                    type="button"
                    aria-label="Terms of Service"
                    className="text-primary font-medium hover:underline"
                  >
                    Terms of Service
                  </button>{" "}
                  and{" "}
                  <button
                    type="button"
                    aria-label="Privacy Policy"
                    className="text-primary font-medium hover:underline"
                  >
                    Privacy Policy
                  </button>
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading || !acceptTerms}
                data-ocid="register-submit"
                className="btn-accent w-full py-3 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
              >
                {isLoading ? (
                  <>
                    <Spinner size="sm" /> Creating Account…
                  </>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>
          </div>

          {/* Footer Link */}
          <p className="text-center text-sm text-muted-foreground mt-5">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary hover:underline font-semibold"
              data-ocid="register-login-link"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </Layout>
  );
}
