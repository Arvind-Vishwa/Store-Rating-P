import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../api/axios";
import { formatRating } from "../../utils/Format";
import RatingBadge from "../../components/RatingBadge";

function UserDetails() {
  const { id } = useParams(); // id from URL: /admin/users/5
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await api.get(`/admin/users/${id}`);
        setUser(res.data.user);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load user");
      }
    };
    loadUser();
  }, [id]);

  if (error) return <div className="alert-error">{error}</div>;
  if (!user) return <p>Loading...</p>;

  return (
    <div className="card" style={{ maxWidth: 600 }}>
      <h1 className="page-title">User Details</h1>

      <table>
        <tbody>
          <tr><th>Name</th><td>{user.name}</td></tr>
          <tr><th>Email</th><td>{user.email}</td></tr>
          <tr><th>Address</th><td>{user.address}</td></tr>
          <tr><th>Role</th><td>{user.role}</td></tr>

          {/* Only for store owners */}
          {user.role === "OWNER" && (
            <>
              <tr><th>Store</th><td>{user.store_name || "No store linked yet"}</td></tr>
              <tr><th>Rating</th><td><RatingBadge value={user.rating} /></td></tr>
            </>
          )}
        </tbody>
      </table>

      <br />
      <Link to="/admin/users" className="btn">← Back to users</Link>
    </div>
  );
}

export default UserDetails;