import api from "./api";

const API_URL = "/orders";

// Orders
export const getOrders = async () => {
  const res = await api.get(API_URL);
  return res.data;
};

export const getOrderById = async (id) => {
  const res = await api.get(`${API_URL}/${id}`);
  return res.data;
};

export const createOrder = async (orderData) => {
  const res = await api.post(`${API_URL}/createOrders`, orderData);
  return res.data;
};
