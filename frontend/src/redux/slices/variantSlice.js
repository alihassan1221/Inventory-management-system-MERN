import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getVariantsByProduct, createVariant, updateVariant, deleteVariant, getVariants } from "../../services/variantServices";

// Fetch variants by product
export const fetchVariants = createAsyncThunk("variants/fetchByProduct", async (productId) => {
  const res = await getVariantsByProduct(productId);
  return res.data;
});

export const fetchAllVariants = createAsyncThunk(
  "variants/fetchAll",
  async () => {
    const res = await getVariants();
    return res.data;
  }
);

// Add variant
export const addVariant = createAsyncThunk("variants/add", async ({ productId, data }) => {
  const res = await createVariant(productId, data);
  return res.data;
});

// Edit variant
export const editVariant = createAsyncThunk("variants/edit", async ({ id, data }) => {
  const res = await updateVariant(id, data);
  return res.data;
});

// Delete variant
export const removeVariant = createAsyncThunk("variants/remove", async (id) => {
  await deleteVariant(id);
  return id;
});

const variantSlice = createSlice({
  name: "variants",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearVariants: (state) => { state.list = []; state.error = null; state.loading = false; },
    updateStock: (state, action) => {
      const { variantId, stock } = action.payload;
      const variant = state.list.find(v => v._id === variantId);
      if (variant) variant.stock = stock;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch variants
      .addCase(fetchVariants.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchVariants.fulfilled, (state, action) => { state.loading = false; state.list = action.payload; })
      .addCase(fetchVariants.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(fetchAllVariants.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAllVariants.fulfilled, (state, action) => { state.loading = false; state.list = action.payload; })
      .addCase(fetchAllVariants.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      // Add variant
    
      .addCase(addVariant.fulfilled, (state, action) => {
        state.list = [...state.list, action.payload];
      })

      // Edit variant
      .addCase(editVariant.fulfilled, (state, action) => {
        const index = state.list.findIndex(v => v._id === action.payload._id);
        if (index !== -1) state.list[index] = action.payload;
      })

      // Delete variant
      .addCase(removeVariant.fulfilled, (state, action) => {
        state.list = state.list.filter(v => v._id !== action.payload);
      });
  }
});

export const { clearVariants, updateStock } = variantSlice.actions;
export default variantSlice.reducer;
