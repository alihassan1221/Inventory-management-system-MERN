// Save item
export const setItem = (key, value) => {
  localStorage.setItem(key, value);
};

// Get item
export const getItem = (key) => {
  return localStorage.getItem(key);
};

// Remove item
export const removeItem = (key) => {
  localStorage.removeItem(key);
};

// Clear all auth-related items
export const clearAuthData = () => {
  removeItem("token");
  removeItem("role");
};

// Check if user is logged in
export const isLoggedIn = () => !!getItem("token");
