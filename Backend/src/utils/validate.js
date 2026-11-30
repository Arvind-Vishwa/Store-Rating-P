// Each function returns an error message, or null if the value is valid

const validateName = (name) => {
  if (!name || name.trim() === "") return "Name is required";
  const length = name.trim().length;
  if (length < 20) return "Name must be at least 20 characters";
  if (length > 60) return "Name must be at most 60 characters";
  return null;
};

const validateEmail = (email) => {
  if (!email || email.trim() === "") return "Email is required";
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) return "Please enter a valid email";
  return null;
};

const validateAddress = (address) => {
  if (!address || address.trim() === "") return "Address is required";
  if (address.trim().length > 400) return "Address must be at most 400 characters";
  return null;
};

const validatePassword = (password) => {
  if (!password) return "Password is required";
  if (password.length < 8 || password.length > 16) {
    return "Password must be 8 to 16 characters";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must have at least one uppercase letter";
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return "Password must have at least one special character";
  }
  return null;
};

const validateRole = (role) => {
  const roles = ["ADMIN", "USER", "OWNER"];
  if (!roles.includes(role)) return "Role must be ADMIN, USER or OWNER";
  return null;
};

const validateRating = (rating) => {
  const value = Number(rating);
  if (!Number.isInteger(value) || value < 1 || value > 5) {
    return "Rating must be a number from 1 to 5";
  }
  return null;
};

// Runs many checks at once and collects all errors in one object
// Example result: { name: "Name must be at least 20 characters" }
const collectErrors = (checks) => {
  const errors = {};
  for (const field in checks) {
    if (checks[field]) errors[field] = checks[field];
  }
  return errors;
};

module.exports = {
  validateName,
  validateEmail,
  validateAddress,
  validatePassword,
  validateRole,
  validateRating,
  collectErrors,
};