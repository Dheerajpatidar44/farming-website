import { createSlice } from '@reduxjs/toolkit';

const loadCartFromStorage = () => {
    try {
      const savedCart = localStorage.getItem('hygenix_cart');
      if (savedCart) return JSON.parse(savedCart);
    } catch (err) {
      console.error("Cart loading failed:", err);
    }
    return { cartItems: [], totalQuantity: 0, totalAmount: 0 };
  };
  
  const saveCartToStorage = (state) => {
    localStorage.setItem('hygenix_cart', JSON.stringify(state));
  };
  
  const initialState = loadCartFromStorage();

const cartSlice = createSlice({
  name: 'addToCart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const newItem = action.payload;
      const existingItem = state.cartItems.find((item) => item._id === newItem._id);
      state.totalQuantity++;
      if (!existingItem) {
        state.cartItems.push({
          _id: newItem._id,
          name: newItem.name,
          image: newItem.image || (Array.isArray(newItem.images) && newItem.images.length > 0 ? newItem.images[0] : ""),
          price: Number(newItem.price),
          quantity: 1,
          totalPrice: Number(newItem.price),
          packSize: newItem.quantity,  
          unit: newItem.unit || "pcs", 
        });
      } else {
        existingItem.quantity++;
        existingItem.totalPrice += Number(newItem.price);
      }
      state.totalAmount = state.cartItems.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0
      );
      saveCartToStorage(state);
    },
    removeFromCart(state, action) {
      const id = action.payload;
      const existingItem = state.cartItems.find((item) => item._id === id);
      if (existingItem) {
        state.totalQuantity--;
        if (existingItem.quantity === 1) {
          state.cartItems = state.cartItems.filter((item) => item._id !== id);
        } else {
          existingItem.quantity--;
          existingItem.totalPrice -= existingItem.price;
        }
      }
      state.totalAmount = state.cartItems.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0
      );
      saveCartToStorage(state);
    },
    deleteFromCart(state, action) {
      const id = action.payload;
      const existingItem = state.cartItems.find((item) => item._id === id);
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.cartItems = state.cartItems.filter((item) => item._id !== id);
      }
      state.totalAmount = state.cartItems.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0
      );
      saveCartToStorage(state);
    },
    clearCart(state) {
      state.cartItems = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
      saveCartToStorage(state);
    },
  },
});

export const { addToCart, removeFromCart, deleteFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;