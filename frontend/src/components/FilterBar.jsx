import { useState } from "react";

// fields example:
// [{ name: "name", placeholder: "Search by name" },
//  { name: "role", type: "select", options: [{ value: "", label: "All roles" }, ...] }]

function FilterBar({ fields, onSearch }) {
  // Start every field as empty string
  const emptyValues = {};
  fields.forEach((field) => {
    emptyValues[field.name] = "";
  });

  const [values, setValues] = useState(emptyValues);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(values);
  };

  const handleClear = () => {
    setValues(emptyValues);
    onSearch(emptyValues);
  };

  return (
    <form className="filters" onSubmit={handleSubmit}>
      {fields.map((field) =>
        field.type === "select" ? (
          <select
            key={field.name}
            name={field.name}
            value={values[field.name]}
            onChange={handleChange}
          >
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            key={field.name}
            type="text"
            name={field.name}
            value={values[field.name]}
            onChange={handleChange}
            placeholder={field.placeholder}
          />
        )
      )}

      <button type="submit" className="btn btn-primary">Search</button>
      <button type="button" className="btn" onClick={handleClear}>Clear</button>
    </form>
  );
}

export default FilterBar;