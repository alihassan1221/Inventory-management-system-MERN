import api from "./api";

export const getUsers = () => api.get("/users");
export const getUserCount = async () => {
const res = await getUsers();
  return res.data.length;
};  
export const getUserById = (id) => api.get(`/users/${id}`);
export const createUser = (data) => api.post("/users", data);
export const updateUser = (id, data) => api.put(`/users/${id}`, data);
export const deleteUser = (id) => api.delete(`/users/${id}`);
export const getProfile = () => api.get("/auth/profile/me");
export const updateProfile = (data) => api.put("/auth/profile/me", data);
