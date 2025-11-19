import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getProducts,
  getCategories,
} from "../services/products";

// Fetch all products
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    // uses services/products.js → api.js
    const data = await getProducts();
    return data; // array of products
  }
);

// Fetch all categories
export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async () => {
    const data = await getCategories();
    return data; // array of strings
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    categories: [],
    status: "idle", // "idle" | "loading" | "succeeded" | "failed"
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // PRODUCTS
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Something went wrong";
      });

    // CATEGORIES
    builder
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload || [];
      })
      .addCase(fetchCategories.rejected, (state) => {
        // do not fail the whole page if categories fail
        state.categories = [];
      });
  },
});

// Selectors used in Home.jsx
export const selectAllProducts = (state) => state.products.items;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;
export const selectCategories = (state) => state.products.categories || [];

export default productSlice.reducer;
