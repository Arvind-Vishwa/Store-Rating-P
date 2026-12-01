import { useState } from "react";
import DataTable from "../../components/DataTable";
import FilterBar from "../../components/FilterBar";
import StarRating from "../../components/StarRating";

function UserList() {
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");
  const [stars, setStars] = useState(0);

  const rows = [
    { id: 1, name: "Test User One", email: "one@test.com" },
    { id: 2, name: "Test User Two", email: "two@test.com" },
  ];

  return (
    <>
      <FilterBar
        fields={[{ name: "name", placeholder: "Search by name" }]}
        onSearch={(values) => console.log("Search:", values)}
      />
      <DataTable
        columns={[
          { key: "name", label: "Name", sortable: true },
          { key: "email", label: "Email", sortable: true },
        ]}
        rows={rows}
        sortBy={sortBy}
        order={order}
        onSort={(key, newOrder) => {
          setSortBy(key);
          setOrder(newOrder);
        }}
      />
      <br />
      <StarRating value={stars} onChange={setStars} />
      <p>Selected: {stars}</p>
    </>
  );
}

export default UserList;