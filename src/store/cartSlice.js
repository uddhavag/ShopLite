import { createSlice } from "@reduxjs/toolkit";

// Load cart from localStorage (if exists)
const loadCart = () => {
  try {
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

// Save cart to localStorage
const saveCart = (items) => {
  localStorage.setItem("cartItems", JSON.stringify(items));
};

const initialState = {
  items: loadCart(), // [{ id, title, price, image, quantity }]
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Add new item or increase quantity
    addToCart: (state, action) => {
      const item = action.payload; // { id, title, price, image, quantity }

      const existing = state.items.find((p) => p.id === item.id);

      if (existing) {
        existing.quantity += item.quantity;
      } else {
        state.items.push(item);
      }

      saveCart(state.items);
    },

    // Remove product completely
    removeFromCart: (state, action) => {
      const id = action.payload;

      state.items = state.items.filter((item) => item.id !== id);

      saveCart(state.items);
    },

    // Update quantity (1–10)
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;

      const product = state.items.find((item) => item.id === id);
      if (product) {
        product.quantity = quantity;
      }

      saveCart(state.items);
    },

    // Clear cart (after order success)
    clearCart: (state) => {
      state.items = [];
      saveCart([]);
    },
  },
});


export const selectCartItems = (state) => state.cart.items;

export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

// Export actions
export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
