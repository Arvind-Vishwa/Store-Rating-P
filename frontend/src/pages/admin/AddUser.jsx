import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import {
  validateName,
  validateEmail,
  validateAddress,
  validatePassword,
  hasNoErrors,
} from "../../utils/validate";

function AddUser() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    role: "USER",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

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
      password: validatePassword(form.password),
    };
    setErrors(newErrors);
    if (!hasNoErrors(newErrors)) return;

    try {
      setSubmitting(true);
      await api.post("/admin/users", form);
      navigate("/admin/users");
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) setErrors(data.errors);
      setServerError(data?.message || "Could not add user");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 600 }}>
      <h1 className="page-title">Add User</h1>

      {serverError && <div className="alert-error">{serverError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Full name</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="20 to 60 characters" />
          <small className="text-muted">{form.name.trim().length}/60</small>
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Email</label>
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
          <label>Password</label>
          <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="8-16 chars, 1 uppercase, 1 special" />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>

        <div className="form-group">
          <label>Role</label>
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="USER">Normal User</option>
            <option value="ADMIN">Admin</option>
            <option value="OWNER">Store Owner</option>
          </select>
          {errors.role && <p className="error-text">{errors.role}</p>}
        </div>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Saving..." : "Add User"}
        </button>
        <Link to="/admin/users" className="btn" style={{ marginLeft: 10 }}>Cancel</Link>
      </form>
    </div>
  );
}

export default AddUser;