import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getHomePath } from "../utils/roleHome";

// roles = which roles can open these pages. No roles = any logged-in user.
function ProtectedRoute({ roles }) {
  const { user } = useAuth();

  // Not logged in → go to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but wrong role → go to their own home page
  if (roles && !roles.includes(user.role)) {
    return <Navigate to={getHomePath(user.role)} replace />;
  }

  // Allowed → show the page
  return <Outlet />;
}

export default ProtectedRoute;