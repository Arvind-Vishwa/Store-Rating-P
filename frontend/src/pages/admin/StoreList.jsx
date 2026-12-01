import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import DataTable from "../../components/DataTable";
import FilterBar from "../../components/FilterBar";
import { formatRating } from "../../utils/Format";
import RatingBadge from "../../components/RatingBadge";

function StoreList() {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStores = async () => {
      try {
        setLoading(true);
        const res = await api.get("/admin/stores", {
          params: { ...filters, sortBy, order },
        });
        setStores(res.data.stores);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Could not load stores");
      } finally {
        setLoading(false);
      }
    };
    loadStores();
  }, [filters, sortBy, order]);

  const handleSort = (key, newOrder) => {
    setSortBy(key);
    setOrder(newOrder);
  };

  const columns = [
    { key: "name", label: "Name", sortable: true },
    { key: "email", label: "Email", sortable: true },
    { key: "address", label: "Address", sortable: true },
    {
      
        key: "rating",
        label: "Rating",
        sortable: true,
        align: "center",
        render: (store) => <RatingBadge value={store.rating} />,
      
    },
    {
      key: "owner_name",
      label: "Owner",
      render: (store) => store.owner_name || <span className="text-muted">No owner</span>,
    },
  ];

  const filterFields = [
    { name: "name", placeholder: "Filter by name" },
    { name: "email", placeholder: "Filter by email" },
    { name: "address", placeholder: "Filter by address" },
  ];

  return (
    <>
      <div className="flex-between">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Stores</h1>
        <Link to="/admin/stores/new" className="btn btn-primary">+ Add Store</Link>
      </div>

      <div className="card">
        <FilterBar fields={filterFields} onSearch={setFilters} />

        {error && <div className="alert-error">{error}</div>}

        {loading ? (
          <p>Loading...</p>
        ) : (
          <DataTable
            columns={columns}
            rows={stores}
            sortBy={sortBy}
            order={order}
            onSort={handleSort}
            emptyText="No stores found"
          />
        )}
      </div>
    </>
  );
}

export default StoreList;