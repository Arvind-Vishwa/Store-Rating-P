// Where each role should go after login
export const getHomePath = (role) => {
  if (role === "ADMIN") return "/admin";
  if (role === "OWNER") return "/owner";
  return "/stores";
};