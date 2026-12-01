export const validateName = (name) => {
    if (!name || name.trim() === "") return "Name is required";
    const length = name.trim().length;
    if (length < 20) return "Name must be at least 20 characters";
    if (length > 60) return "Name must be at most 60 characters";
    return "";
  };
  
  export const validateEmail = (email) => {
    if (!email || email.trim() === "") return "Email is required";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) return "Please enter a valid email";
    return "";
  };
  
  export const validateAddress = (address) => {
    if (!address || address.trim() === "") return "Address is required";
    if (address.trim().length > 400) return "Address must be at most 400 characters";
    return "";
  };
  
  export const validatePassword = (password) => {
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
    return "";
  };
  
  // Returns true if there are no errors in the errors object
  export const hasNoErrors = (errors) => {
    return Object.values(errors).every((error) => error === "");
  };