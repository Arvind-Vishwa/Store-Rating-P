import { useEffect, useState } from "react";
import api from "../../api/axios";
import DataTable from "../../components/DataTable";
import FilterBar from "../../components/FilterBar";
import RatingCell from "../../components/RatingCell";
import { formatRating } from "../../utils/Format";
import RatingBadge from "../../components/RatingBadge";

function UserStores() {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadStores = async () => {
      try {
        setLoading(true);
        const res = await api.get("/stores", {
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

  // After a rating is saved: update only that store in the list (no reload)
  const handleRatingSaved = (storeId, myRating, overallRating, message) => {
    setStores((prev) =>
      prev.map((store) =>
        store.id === storeId
          ? { ...store, my_rating: myRating, overall_rating: overallRating }
          : store
      )
    );
    setSuccess(message);
    setTimeout(() => setSuccess(""), 3000);
  };

  const columns = [
    { key: "name", label: "Store Name", sortable: true },
    { key: "address", label: "Address", sortable: true },
    {
      key: "overall_rating",
      label: "Overall Rating",
      sortable: true,
      sortKey: "rating",
      align: "center",
      render: (store) => <RatingBadge value={store.overall_rating} />,
    },
    {
      key: "my_rating",
      label: "Your Rating",
      align: "center",
      render: (store) => (
        <RatingBadge value={store.my_rating} mine emptyText="Not rated" />
      ),
    },
    {
      key: "rate",
      label: "Rate this store",
      align: "center",
      render: (store) => <RatingCell store={store} onSaved={handleRatingSaved} />,
    },
  ];

  const filterFields = [
    { name: "name", placeholder: "Search by store name" },
    { name: "address", placeholder: "Search by address" },
  ];

  return (
    <>
      <h1 className="page-title">All Stores</h1>

      <div className="card">
        <FilterBar fields={filterFields} onSearch={setFilters} />

        {error && <div className="alert-error">{error}</div>}
        {success && <div className="alert-success">{success}</div>}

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

export default UserStores;