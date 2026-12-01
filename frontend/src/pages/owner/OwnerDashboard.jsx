import { useEffect, useState } from "react";
import api from "../../api/axios";
import DataTable from "../../components/DataTable";
import StarRating from "../../components/StarRating";
import { formatRating } from "../../utils/Format";

function OwnerDashboard() {
  const [data, setData] = useState(null);
  const [sortBy, setSortBy] = useState("date");
  const [order, setOrder] = useState("desc"); 
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await api.get("/owner/dashboard", {
          params: { sortBy, order },
        });
        setData(res.data);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Could not load dashboard");
      }
    };
    loadDashboard();
  }, [sortBy, order]);

  const handleSort = (key, newOrder) => {
    setSortBy(key);
    setOrder(newOrder);
  };

  if (error) {
    return (
      <>
        <h1 className="page-title">My Store Dashboard</h1>
        <div className="alert-error">{error}</div>
      </>
    );
  }

  if (!data) return <p>Loading...</p>;

  const columns = [
    { key: "name", label: "User Name", sortable: true },
    { key: "email", label: "Email", sortable: true },
    {
      key: "rating",
      label: "Rating",
      sortable: true,
      render: (row) => <StarRating value={row.rating} readOnly />,
    },
    {
      key: "updated_at",
      label: "Rated On",
      sortable: true,
      sortKey: "date",
      render: (row) => new Date(row.updated_at).toLocaleDateString(),
    },
  ];

  return (
    <>
      <h1 className="page-title">My Store Dashboard</h1>

      <div className="card">
        <h2>{data.store.name}</h2>
        <p className="text-muted">{data.store.address}</p>
        <p className="text-muted">{data.store.email}</p>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>Average Rating</h3>
          <p>{data.averageRating ? Number(data.averageRating).toFixed(1) : "–"}</p>
          <StarRating value={Math.round(data.averageRating || 0)} readOnly />
        </div>
        <div className="stat-card">
          <h3>Total Ratings</h3>
          <p>{data.totalRatings}</p>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Users who rated your store</h3>
        <DataTable
          columns={columns}
          rows={data.raters}
          sortBy={sortBy}
          order={order}
          onSort={handleSort}
          emptyText="No ratings yet"
        />
      </div>
    </>
  );
}

export default OwnerDashboard;