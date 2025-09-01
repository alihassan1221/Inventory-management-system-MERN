import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import productReducer from "./slices/productSlice";
import variantReducer from "./slices/variantSlice";
import userReducer from "./slices/userSlice";
import inventoryReducer from "./slices/inventorySlice"
import orderReducer from "./slices/orderSlice";
import cartReducer from "./slices/cartSlice";
import wishlistReducer from "./slices/wishlistSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    variants: variantReducer,
    user: userReducer,
    inventory: inventoryReducer,
    orders: orderReducer,
    wishlist: wishlistReducer,
    cart: cartReducer,
  },
});

export default store;
