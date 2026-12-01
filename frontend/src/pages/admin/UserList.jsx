import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import DataTable from "../../components/DataTable";
import FilterBar from "../../components/FilterBar";

function UserList() {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load users again whenever filters or sorting change
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const res = await api.get("/admin/users", {
          params: { ...filters, sortBy, order },
        });
        setUsers(res.data.users);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Could not load users");
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, [filters, sortBy, order]);

  const handleSort = (key, newOrder) => {
    setSortBy(key);
    setOrder(newOrder);
  };

  const columns = [
    { key: "name", label: "Name", sortable: true },
    { key: "email", label: "Email", sortable: true },
    { key: "address", label: "Address", sortable: true },
    { key: "role", label: "Role", sortable: true },
    {
      key: "actions",
      label: "Actions",
      render: (user) => (
        <Link to={`/admin/users/${user.id}`} className="btn btn-small">
          View
        </Link>
      ),
    },
  ];

  const filterFields = [
    { name: "name", placeholder: "Filter by name" },
    { name: "email", placeholder: "Filter by email" },
    { name: "address", placeholder: "Filter by address" },
    {
      name: "role",
      type: "select",
      options: [
        { value: "", label: "All roles" },
        { value: "ADMIN", label: "Admin" },
        { value: "USER", label: "Normal User" },
        { value: "OWNER", label: "Store Owner" },
      ],
    },
  ];

  return (
    <>
      <div className="flex-between">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Users</h1>
        <Link to="/admin/users/new" className="btn btn-primary">+ Add User</Link>
      </div>

      <div className="card">
        <FilterBar fields={filterFields} onSearch={setFilters} />

        {error && <div className="alert-error">{error}</div>}

        {loading ? (
          <p>Loading...</p>
        ) : (
          <DataTable
            columns={columns}
            rows={users}
            sortBy={sortBy}
            order={order}
            onSort={handleSort}
            emptyText="No users found"
          />
        )}
      </div>
    </>
  );
}

export default UserList;