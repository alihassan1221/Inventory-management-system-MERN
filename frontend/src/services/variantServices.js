import api from "./api";

const API_URL = "/variants";

// Variants
export const getVariants = () => api.get(API_URL);
export const createVariant = (productId, data) => api.post(`${API_URL}/${productId}`, data);
export const getVariantsByProduct = (productId) => api.get(`${API_URL}/${productId}`);
export const updateVariant = (variantId, data) => api.put(`${API_URL}/${variantId}`, data);
export const deleteVariant = (variantId) => api.delete(`${API_URL}/${variantId}`);
export const getLowStockVariants = () => api.get(`${API_URL}/low-stock`);

