import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import {
  validateName,
  validateEmail,
  validateAddress,
  hasNoErrors,
} from "../../utils/validate";

function AddStore() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", address: "", ownerId: "" });
  const [owners, setOwners] = useState([]);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Load all store owners for the dropdown
  useEffect(() => {
    const loadOwners = async () => {
      try {
        const res = await api.get("/admin/users", { params: { role: "OWNER" } });
        setOwners(res.data.users);
      } catch (err) {
        setServerError("Could not load store owners");
      }
    };
    loadOwners();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const newErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      address: validateAddress(form.address),
    };
    setErrors(newErrors);
    if (!hasNoErrors(newErrors)) return;

    try {
      setSubmitting(true);
      await api.post("/admin/stores", {
        name: form.name,
        email: form.email,
        address: form.address,
        ownerId: form.ownerId ? Number(form.ownerId) : null,
      });
      navigate("/admin/stores");
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) setErrors(data.errors);
      setServerError(data?.message || "Could not add store");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 600 }}>
      <h1 className="page-title">Add Store</h1>

      {serverError && <div className="alert-error">{serverError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Store name</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="20 to 60 characters" />
          <small className="text-muted">{form.name.trim().length}/60</small>
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Store email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Address</label>
          <textarea name="address" rows="3" value={form.address} onChange={handleChange} placeholder="Max 400 characters" />
          <small className="text-muted">{form.address.trim().length}/400</small>
          {errors.address && <p className="error-text">{errors.address}</p>}
        </div>

        <div className="form-group">
          <label>Store owner (optional)</label>
          <select name="ownerId" value={form.ownerId} onChange={handleChange}>
            <option value="">-- No owner --</option>
            {owners.map((owner) => (
              <option key={owner.id} value={owner.id}>
                {owner.name} ({owner.email})
              </option>
            ))}
          </select>
          <small className="text-muted">
            Each owner can have only one store. Create the owner first from Add User.
          </small>
        </div>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Saving..." : "Add Store"}
        </button>
        <Link to="/admin/stores" className="btn" style={{ marginLeft: 10 }}>Cancel</Link>
      </form>
    </div>
  );
}

export default AddStore;