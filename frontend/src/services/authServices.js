import api from "./api";

const API_URL = "/auth";
export const login = (credentials) => api.post(`${API_URL}/login`, credentials);
export const register = (data) => api.post(`${API_URL}/register`, data);
