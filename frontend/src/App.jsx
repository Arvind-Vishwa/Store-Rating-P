import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { getHomePath } from "./utils/roleHome";

import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

import AdminDashboard from "./pages/admin/AdminDashboard";
import UserList from "./pages/admin/UserList";
import AddUser from "./pages/admin/AddUser";
import UserDetails from "./pages/admin/UserDetails";
import StoreList from "./pages/admin/StoreList";
import AddStore from "./pages/admin/AddStore";

import UserStores from "./pages/user/UserStores";
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import UpdatePassword from "./pages/common/UpdatePassword";

function App() {
  const { user, loading } = useAuth();

  if (loading) return <p className="container">Loading...</p>;

  return (
    <Routes>
      {/* Public pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Pages with navbar (must be logged in) */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          {/* Admin only */}
          <Route element={<ProtectedRoute roles={["ADMIN"]} />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<UserList />} />
            <Route path="/admin/users/new" element={<AddUser />} />
            <Route path="/admin/users/:id" element={<UserDetails />} />
            <Route path="/admin/stores" element={<StoreList />} />
            <Route path="/admin/stores/new" element={<AddStore />} />
          </Route>

          {/* Normal user only */}
          <Route element={<ProtectedRoute roles={["USER"]} />}>
            <Route path="/stores" element={<UserStores />} />
          </Route>

          {/* Store owner only */}
          <Route element={<ProtectedRoute roles={["OWNER"]} />}>
            <Route path="/owner" element={<OwnerDashboard />} />
          </Route>

          {/* Any logged-in user */}
          <Route path="/update-password" element={<UpdatePassword />} />
        </Route>
      </Route>

      {/* Anything else → home page (or login) */}
      <Route
        path="*"
        element={<Navigate to={user ? getHomePath(user.role) : "/login"} replace />}
      />
    </Routes>
  );
}

export default App;