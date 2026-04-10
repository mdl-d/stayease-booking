import { e as useAuth, j as jsxRuntimeExports, N as Navigate } from "./index-BUwMmFMU.js";
function ProtectedRoute({
  children,
  redirectTo = "/login"
}) {
  const { currentUser, isLoading } = useAuth();
  if (isLoading) return null;
  if (!currentUser) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: redirectTo });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
export {
  ProtectedRoute as P
};
