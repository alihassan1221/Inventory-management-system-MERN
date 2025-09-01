import api from "./api";

const API_URL = "/inventory";

// Inventory endpoints
export const getInventory = () => api.get(API_URL);
export const getLowStockAlerts = (threshold = 5) => api.get(`${API_URL}/low-stock?threshold=${threshold}`);
export const getStockHistory = (variantId) => api.get(`${API_URL}/history/${variantId}`);
export const getProductPerformance = () => api.get(`${API_URL}/performance`);
export const addStock = (variantId, quantity) => api.post(`${API_URL}/add/${variantId}`, { quantity });
export const reduceStock = (variantId, quantity, source = "manual") => api.post(`${API_URL}/reduce/${variantId}`, { quantity, source });
export const exportInventoryReport = () => api.get(`${API_URL}/export`, { responseType: 'blob' });