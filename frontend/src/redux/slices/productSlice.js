import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from "../../services/productServices";

// Fetch all products
export const fetchProducts = createAsyncThunk("products/fetchAll", async () => {
  const res = await getProducts();
  console.log("products", res.data)
  return res.data;
});

// Fetch single product
export const fetchProductById = createAsyncThunk("products/fetchById", async (id) => {
  const res = await getProductById(id);
  return res.data;
});

// Create product
export const addProduct = createAsyncThunk("products/add", async (data) => {
  const res = await createProduct(data);
  return res.data;
});

// Update product
export const editProduct = createAsyncThunk("products/edit", async ({ id, data }) => {
  const res = await updateProduct(id, data);
  return res.data;
});

// Delete product
export const removeProduct = createAsyncThunk("products/remove", async (id) => {
  await deleteProduct(id);
  return id;
});

const productSlice = createSlice({
  name: "products",
  initialState: {
    list: [],
    current: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all products
      .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProducts.fulfilled, (state, action) => { state.loading = false; state.list = action.payload; })
      .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      // Fetch single product
      .addCase(fetchProductById.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProductById.fulfilled, (state, action) => { state.loading = false; state.current = action.payload; })
      .addCase(fetchProductById.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      // Add product
      .addCase(addProduct.fulfilled, (state, action) => { state.list.push(action.payload); })

      // Edit product
      .addCase(editProduct.fulfilled, (state, action) => {
        const index = state.list.findIndex(p => p._id === action.payload._id);
        if (index !== -1) state.list[index] = action.payload;
        if (state.current?._id === action.payload._id) state.current = action.payload;
      })

      // Delete product
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.list = state.list.filter(p => p._id !== action.payload);
        if (state.current?._id === action.payload) state.current = null;
      });
  }
});

export default productSlice.reducer;
