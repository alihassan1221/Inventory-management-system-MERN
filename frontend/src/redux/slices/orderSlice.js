import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createOrder, getOrders } from "../../services/orderServices";

export const fetchOrders = createAsyncThunk("orders/fetchOrders", async () => {
  return await getOrders();
});

export const createOrders = createAsyncThunk("orders/createOrders", async (data) => {
  return await createOrder(data);
});

const orderSlice = createSlice({
  name: "orders",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default orderSlice.reducer;
