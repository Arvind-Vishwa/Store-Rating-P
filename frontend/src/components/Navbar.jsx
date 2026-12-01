import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div>
        <span className="navbar-brand" style={{ marginRight: 24 }}>Store Rating</span>

        {user.role === "ADMIN" && (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/admin/users">Users</Link>
            <Link to="/admin/stores">Stores</Link>
          </>
        )}

        {user.role === "USER" && <Link to="/stores">Stores</Link>}

        {user.role === "OWNER" && <Link to="/owner">My Store</Link>}

        <Link to="/update-password">Update Password</Link>
      </div>

      <div>
        <span style={{ marginRight: 12 }}>
          {user.name} ({user.role})
        </span>
        <button className="btn btn-danger btn-small" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;