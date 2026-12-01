import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const roleLabels = { ADMIN: "Administrator", USER: "Normal User", OWNER: "Store Owner" };

const linksByRole = {
  ADMIN: [
    { to: "/admin", label: "Dashboard" },
    { to: "/admin/users", label: "Users" },
    { to: "/admin/stores", label: "Stores" },
  ],
  USER: [{ to: "/stores", label: "Stores" }],
  OWNER: [{ to: "/owner", label: "My Store" }],
};

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const links = [...linksByRole[user.role], { to: "/update-password", label: "Password" }];
  const firstName = user.name.split(" ")[0];

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="navbar-brand">
          <span className="brand-mark">★</span> StoreRate
        </span>

        <div className="nav-links">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end>
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>

      <div className="nav-user">
        <div className="avatar">{firstName[0].toUpperCase()}</div>
        <div className="nav-user-info">
          <span>{firstName}</span>
          <small>{roleLabels[user.role]}</small>
        </div>
        <button className="btn btn-danger btn-small" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;