import { u as useNavigate, e as useAuth, d as useToast, r as reactExports, j as jsxRuntimeExports, S as Spinner, L as Link } from "./index-BUwMmFMU.js";
import { L as Layout } from "./Layout-XgbalAGA.js";
import { E as EyeOff, a as Eye } from "./eye-Cv3P5Qrq.js";
import "./x-BserjJ8_.js";
function getPasswordStrength(pw) {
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
const strengthConfig = {
  weak: { label: "Weak", color: "bg-destructive", bars: 1 },
  medium: { label: "Medium", color: "bg-accent", bars: 2 },
  strong: { label: "Strong", color: "bg-green-500", bars: 3 }
};
function PasswordStrengthBar({ password }) {
  if (!password) return null;
  const strength = getPasswordStrength(password);
  const { label, color, bars } = strengthConfig[strength];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2", "data-ocid": "register-strength", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-1", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `h-1.5 flex-1 rounded-full transition-all duration-300 ${n <= bars ? color : "bg-muted"}`
      },
      n
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "p",
      {
        className: `text-xs font-medium ${strength === "weak" ? "text-destructive" : strength === "medium" ? "text-accent" : "text-green-600"}`,
        children: [
          "Password strength: ",
          label
        ]
      }
    )
  ] });
}
function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading, currentUser } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = reactExports.useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirm: ""
  });
  const [showPw, setShowPw] = reactExports.useState(false);
  const [showConfirm, setShowConfirm] = reactExports.useState(false);
  const [acceptTerms, setAcceptTerms] = reactExports.useState(false);
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  if (currentUser) {
    navigate({ to: "/dashboard" });
    return null;
  }
  const update = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrorMsg("");
  };
  const handleSubmit = async (e) => {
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
      const msg = err instanceof Error ? err.message : "Registration failed. Please try again.";
      setErrorMsg(msg);
    }
  };
  const passwordsMatch = form.confirm && form.password === form.confirm;
  const passwordsMismatch = form.confirm && form.password !== form.confirm;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-8rem)] flex items-start justify-center py-10 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary shadow-md mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-2xl text-primary-foreground", children: "S" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Create Account" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1.5", children: "Join thousands of happy StayEase guests" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-7 shadow-elevated", children: [
      errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "bg-destructive/10 border border-destructive/30 text-destructive text-sm rounded-lg px-4 py-3 mb-5",
          "data-ocid": "register-error",
          children: errorMsg
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "fullName",
              className: "block text-sm font-medium text-foreground mb-1.5",
              children: "Full Name"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "fullName",
              type: "text",
              required: true,
              value: form.fullName,
              onChange: (e) => update("fullName", e.target.value),
              "data-ocid": "register-name",
              className: "input-field w-full",
              placeholder: "Jane Smith"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "reg-email",
              className: "block text-sm font-medium text-foreground mb-1.5",
              children: "Email Address"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "reg-email",
              type: "email",
              required: true,
              autoComplete: "email",
              value: form.email,
              onChange: (e) => update("email", e.target.value),
              "data-ocid": "register-email",
              className: "input-field w-full",
              placeholder: "you@example.com"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "phone",
              className: "block text-sm font-medium text-foreground mb-1.5",
              children: "Phone Number"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "phone",
              type: "tel",
              required: true,
              value: form.phone,
              onChange: (e) => update("phone", e.target.value),
              "data-ocid": "register-phone",
              className: "input-field w-full",
              placeholder: "+1 (555) 000-0000"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "reg-password",
              className: "block text-sm font-medium text-foreground mb-1.5",
              children: "Password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "reg-password",
                type: showPw ? "text" : "password",
                required: true,
                minLength: 8,
                autoComplete: "new-password",
                value: form.password,
                onChange: (e) => update("password", e.target.value),
                "data-ocid": "register-password",
                className: "input-field w-full pr-11",
                placeholder: "Min. 8 characters"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-label": showPw ? "Hide password" : "Show password",
                onClick: () => setShowPw((v) => !v),
                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-0.5",
                children: showPw ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PasswordStrengthBar, { password: form.password })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "confirm",
              className: "block text-sm font-medium text-foreground mb-1.5",
              children: "Confirm Password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "confirm",
                type: showConfirm ? "text" : "password",
                required: true,
                autoComplete: "new-password",
                value: form.confirm,
                onChange: (e) => update("confirm", e.target.value),
                "data-ocid": "register-confirm",
                className: `input-field w-full pr-11 ${passwordsMismatch ? "border-destructive focus:ring-destructive/40" : passwordsMatch ? "border-green-400 focus:ring-green-400/40" : ""}`,
                placeholder: "Repeat your password"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-label": showConfirm ? "Hide password" : "Show password",
                onClick: () => setShowConfirm((v) => !v),
                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-0.5",
                children: showConfirm ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" })
              }
            )
          ] }),
          passwordsMismatch && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: "Passwords do not match." }),
          passwordsMatch && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-green-600 text-xs mt-1", children: "Passwords match ✓" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-start gap-2.5 cursor-pointer select-none pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: acceptTerms,
              onChange: (e) => setAcceptTerms(e.target.checked),
              "data-ocid": "register-terms",
              className: "h-4 w-4 rounded border-border text-primary focus:ring-primary/50 mt-0.5 flex-shrink-0"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground leading-relaxed", children: [
            "I agree to the",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-label": "Terms of Service",
                className: "text-primary font-medium hover:underline",
                children: "Terms of Service"
              }
            ),
            " ",
            "and",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-label": "Privacy Policy",
                className: "text-primary font-medium hover:underline",
                children: "Privacy Policy"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            disabled: isLoading || !acceptTerms,
            "data-ocid": "register-submit",
            className: "btn-accent w-full py-3 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2",
            children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "sm" }),
              " Creating Account…"
            ] }) : "Create Account"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground mt-5", children: [
      "Already have an account?",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/login",
          className: "text-primary hover:underline font-semibold",
          "data-ocid": "register-login-link",
          children: "Sign in"
        }
      )
    ] })
  ] }) }) });
}
export {
  RegisterPage as default
};
