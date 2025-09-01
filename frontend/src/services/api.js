import axios from "axios";
import { getItem } from "../utils/auth";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // ✅ backend ka base URL
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

export default api;
