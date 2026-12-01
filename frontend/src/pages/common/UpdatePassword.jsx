import { useState } from "react";
import api from "../../api/axios";
import { validatePassword } from "../../utils/validate";

function UpdatePassword() {
  const emptyForm = { currentPassword: "", newPassword: "", confirmPassword: "" };

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setSuccess("");

    // 1. Frontend validation
    const newErrors = {
      currentPassword: form.currentPassword ? "" : "Current password is required",
      newPassword: validatePassword(form.newPassword),
      confirmPassword:
        form.newPassword === form.confirmPassword ? "" : "Passwords do not match",
    };

    if (!newErrors.newPassword && form.newPassword === form.currentPassword) {
      newErrors.newPassword = "New password must be different from current password";
    }

    setErrors(newErrors);
    if (Object.values(newErrors).some((error) => error !== "")) return;

    // 2. Call API
    try {
      setSubmitting(true);
      const res = await api.put("/auth/password", {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      setSuccess(res.data.message);
      setForm(emptyForm);
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) setErrors(data.errors);
      setServerError(data?.message || "Could not update password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 500 }}>
      <h1 className="page-title">Update Password</h1>

      {serverError && <div className="alert-error">{serverError}</div>}
      {success && <div className="alert-success">{success}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Current password</label>
          <input
            type="password"
            name="currentPassword"
            value={form.currentPassword}
            onChange={handleChange}
          />
          {errors.currentPassword && <p className="error-text">{errors.currentPassword}</p>}
        </div>

        <div className="form-group">
          <label>New password</label>
          <input
            type="password"
            name="newPassword"
            value={form.newPassword}
            onChange={handleChange}
            placeholder="8-16 chars, 1 uppercase, 1 special"
          />
          {errors.newPassword && <p className="error-text">{errors.newPassword}</p>}
        </div>

        <div className="form-group">
          <label>Confirm new password</label>
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}
        </div>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}

export default UpdatePassword;