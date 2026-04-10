import { u as useNavigate, e as useAuth, d as useToast, r as reactExports, j as jsxRuntimeExports, L as Link, S as Spinner } from "./index-BUwMmFMU.js";
import { L as Layout } from "./Layout-XgbalAGA.js";
import { A as ArrowLeft } from "./arrow-left-Bc_LkHyV.js";
import { L as Lock } from "./lock-QaNO8Ep6.js";
import "./x-BserjJ8_.js";
function AdminLoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, currentUser, isAdmin } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (currentUser && isAdmin) {
      navigate({ to: "/admin" });
    }
  }, [currentUser, isAdmin, navigate]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      showToast("Welcome back, Admin!", "success");
      navigate({ to: "/admin" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Login failed";
      setError("Invalid admin credentials. Please try again.");
      showToast(msg, "error");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[80vh] flex items-center justify-center py-12 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/",
        className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8",
        "data-ocid": "admin-login-back",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
          "Back to main site"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-8 w-8" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Admin Portal" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2 text-sm", children: "Restricted access — administrators only" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleSubmit,
        className: "bg-card border border-border rounded-2xl p-8 shadow-elevated space-y-5",
        children: [
          error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              role: "alert",
              className: "flex items-start gap-3 rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive",
              "data-ocid": "admin-login-error",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4 mt-0.5 shrink-0" }),
                error
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "admin-email",
                className: "block text-sm font-medium text-foreground mb-1.5",
                children: "Admin Email"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "admin-email",
                type: "email",
                required: true,
                autoComplete: "email",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                "data-ocid": "admin-login-email",
                className: "input-field w-full",
                placeholder: "admin@skylineretreats.com"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "admin-password",
                className: "block text-sm font-medium text-foreground mb-1.5",
                children: "Password"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "admin-password",
                type: "password",
                required: true,
                autoComplete: "current-password",
                value: password,
                onChange: (e) => setPassword(e.target.value),
                "data-ocid": "admin-login-password",
                className: "input-field w-full",
                placeholder: "••••••••"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              disabled: isLoading || !email || !password,
              "data-ocid": "admin-login-submit",
              className: "btn-primary w-full py-3 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2",
              children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "sm" }),
                "Signing in…"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4" }),
                "Sign in to Admin Portal"
              ] })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground mt-6", children: [
      "Regular user?",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/login",
          className: "text-primary hover:underline font-medium",
          children: "Go to User Login"
        }
      )
    ] })
  ] }) }) });
}
export {
  AdminLoginPage as default
};
