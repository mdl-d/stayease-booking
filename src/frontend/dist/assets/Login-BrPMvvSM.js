import { u as useNavigate, e as useAuth, d as useToast, r as reactExports, j as jsxRuntimeExports, S as Spinner, L as Link } from "./index-BUwMmFMU.js";
import { L as Layout } from "./Layout-XgbalAGA.js";
import { E as EyeOff, a as Eye } from "./eye-Cv3P5Qrq.js";
import { S as ShieldCheck } from "./shield-check-CmD7PL4c.js";
import "./x-BserjJ8_.js";
function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, currentUser } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPw, setShowPw] = reactExports.useState(false);
  const [rememberMe, setRememberMe] = reactExports.useState(false);
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  if (currentUser) {
    navigate({ to: "/dashboard" });
    return null;
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      await login(email, password);
      showToast("Welcome back!", "success");
      navigate({ to: "/dashboard" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Login failed. Please check your credentials.";
      setErrorMsg(msg);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-8rem)] flex items-start justify-center py-12 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary shadow-md mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-2xl text-primary-foreground", children: "S" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Welcome Back" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1.5", children: "Sign in to your StayEase account" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-7 shadow-elevated", children: [
      errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "bg-destructive/10 border border-destructive/30 text-destructive text-sm rounded-lg px-4 py-3 mb-5",
          "data-ocid": "login-error",
          children: errorMsg
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "email",
              className: "block text-sm font-medium text-foreground mb-1.5",
              children: "Email Address"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "email",
              type: "email",
              required: true,
              autoComplete: "email",
              value: email,
              onChange: (e) => {
                setEmail(e.target.value);
                setErrorMsg("");
              },
              "data-ocid": "login-email",
              className: "input-field w-full",
              placeholder: "you@example.com"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "password",
              className: "block text-sm font-medium text-foreground mb-1.5",
              children: "Password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "password",
                type: showPw ? "text" : "password",
                required: true,
                autoComplete: "current-password",
                value: password,
                onChange: (e) => {
                  setPassword(e.target.value);
                  setErrorMsg("");
                },
                "data-ocid": "login-password",
                className: "input-field w-full pr-11",
                placeholder: "••••••••"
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
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2.5 cursor-pointer select-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: rememberMe,
              onChange: (e) => setRememberMe(e.target.checked),
              "data-ocid": "login-remember",
              className: "h-4 w-4 rounded border-border text-primary focus:ring-primary/50"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: "Remember me" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            disabled: isLoading,
            "data-ocid": "login-submit",
            className: "btn-primary w-full py-3 text-base font-semibold disabled:opacity-50 flex items-center justify-center gap-2",
            children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "sm" }) : "Sign In"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative my-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full border-t border-border" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-center text-xs text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-card px-3", children: "or" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => showToast("Internet Identity login coming soon!", "info"),
          "data-ocid": "login-internet-identity",
          className: "w-full py-3 border-2 border-border rounded-md text-sm font-medium text-foreground hover:border-primary/40 hover:bg-primary/5 transition-smooth flex items-center justify-center gap-2.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 text-primary" }),
            "Login with Internet Identity"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mt-5 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        "Don't have an account?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/register",
            className: "text-primary hover:underline font-semibold",
            "data-ocid": "login-register-link",
            children: "Sign up free"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/admin/login",
          className: "text-muted-foreground hover:text-foreground hover:underline transition-colors",
          "data-ocid": "login-admin-link",
          children: "Admin? Login here →"
        }
      ) })
    ] })
  ] }) }) });
}
export {
  LoginPage as default
};
