import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await api.get("/admin/dashboard");
        setStats(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load dashboard");
      }
    };
    loadStats();
  }, []);

  if (error) return <div className="alert-error">{error}</div>;
  if (!stats) return <p>Loading...</p>;

  return (
    <>
      <h1 className="page-title">Admin Dashboard</h1>

      <div className="stats">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p>{stats.totalUsers}</p>
        </div>
        <div className="stat-card">
          <h3>Total Stores</h3>
          <p>{stats.totalStores}</p>
        </div>
        <div className="stat-card">
          <h3>Total Ratings</h3>
          <p>{stats.totalRatings}</p>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Quick actions</h3>
        <Link to="/admin/users/new" className="btn btn-primary" style={{ marginRight: 10 }}>
          + Add User
        </Link>
        <Link to="/admin/stores/new" className="btn btn-primary">
          + Add Store
        </Link>
      </div>
    </>
  );
}

export default AdminDashboard;