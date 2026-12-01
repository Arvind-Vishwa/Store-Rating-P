import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

// Temporary page to test redirect after login
function TempHome({ title }) {
  const { user, logout } = useAuth();
  return (
    <div className="container">
      <div className="card">
        <h1 className="page-title">{title}</h1>
        <p>Welcome, {user?.name} ({user?.role})</p>
        <br />
        <button className="btn btn-danger" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

function App() {
  const { loading } = useAuth();
  if (loading) return <p className="container">Loading...</p>;

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin" element={<TempHome title="Admin Page" />} />
      <Route path="/stores" element={<TempHome title="User Store List" />} />
      <Route path="/owner" element={<TempHome title="Owner Dashboard" />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;