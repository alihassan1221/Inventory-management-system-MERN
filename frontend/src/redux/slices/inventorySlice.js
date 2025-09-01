import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { 
  getInventory, 
  getLowStockAlerts, 
  getStockHistory, 
  getProductPerformance,
  addStock,
  reduceStock
} from "../../services/inventoryServices";

// Fetch all inventory
export const fetchInventory = createAsyncThunk("inventory/fetchAll", async () => {
  const res = await getInventory();
  return res.data;
});

// Fetch low stock alerts
export const fetchLowStockAlerts = createAsyncThunk("inventory/fetchLowStock", async (threshold = 5) => {
  const res = await getLowStockAlerts(threshold);
  return res.data;
});

// Fetch stock history
export const fetchStockHistory = createAsyncThunk("inventory/fetchHistory", async (variantId) => {
  const res = await getStockHistory(variantId);
  return res.data;
});

// Fetch product performance
export const fetchProductPerformance = createAsyncThunk("inventory/fetchPerformance", async () => {
  const res = await getProductPerformance();
  return res.data;
});

// Add stock
export const increaseStock = createAsyncThunk("inventory/addStock", async ({ variantId, quantity }) => {
  const res = await addStock(variantId, quantity);
  return res.data;
});

// Reduce stock
export const decreaseStock = createAsyncThunk("inventory/reduceStock", async ({ variantId, quantity, source }) => {
  const res = await reduceStock(variantId, quantity, source);
  return res.data;
});

const inventorySlice = createSlice({
  name: "inventory",
  initialState: {
    items: [],
    lowStockAlerts: [],
    stockHistory: [],
    performance: [],
    loading: false,
    error: null,
  },
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      // Fetch inventory
      .addCase(fetchInventory.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchInventory.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchInventory.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })
      
      // Fetch low stock alerts
      .addCase(fetchLowStockAlerts.fulfilled, (state, action) => { state.lowStockAlerts = action.payload; })
      
      // Fetch stock history
      .addCase(fetchStockHistory.fulfilled, (state, action) => { state.stockHistory = action.payload; })
      
      // Fetch product performance
      .addCase(fetchProductPerformance.fulfilled, (state, action) => { state.performance = action.payload; })
      
      // Add stock
      .addCase(increaseStock.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.variantId === action.payload.variantId);
        if (index !== -1) state.items[index] = action.payload;
      })
      
      // Reduce stock
      .addCase(decreaseStock.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.variantId === action.payload.variantId);
        if (index !== -1) state.items[index] = action.payload;
      });
  }
});

export default inventorySlice.reducer;