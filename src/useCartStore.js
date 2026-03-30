import { create } from 'zustand';
import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE = 'http://localhost:5000';

export const useCartStore = create((set, get) => ({
  cart: [],
  totalItems: 0,
  totalPrice: 0,

  // Savatni serverdan yuklash
  fetchCart: async () => {
    try {
      const res = await axios.get(`${API_BASE}/cart`);
      const cartItems = res.data || [];

      const totalItems = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
      const totalPrice = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

      set({ cart: cartItems, totalItems, totalPrice });
    } catch (error) {
      console.error("Cart yuklashda xatolik:", error);
    }
  },

  // Savatga qo'shish
  addItem: async (product) => {
    try {
      const existingItem = get().cart.find(item => item.id === product.id);

      if (existingItem) {
        // Allaqqachon bor bo'lsa - sonini oshirish
        await axios.patch(`${API_BASE}/cart/${existingItem.id}`, {
          quantity: (existingItem.quantity || 1) + 1
        });
      } else {
        // Yangi mahsulot qo'shish
        await axios.post(`${API_BASE}/cart`, {
          ...product,
          quantity: 1
        });
      }

      await get().fetchCart();           // Savatni yangilash
      toast.success(`${product.name} savatga qo'shildi! 🛒`);
    } catch (error) {
      toast.error("Savatga qo'shishda xatolik yuz berdi");
      console.error(error);
    }
  },

  // Sonini o'zgartirish
  updateQuantity: async (id, quantity) => {
    if (quantity < 1) return;
    try {
      await axios.patch(`${API_BASE}/cart/${id}`, { quantity });
      await get().fetchCart();
    } catch (error) {
      console.error(error);
    }
  },

  // Savatdan o'chirish
  removeItem: async (id) => {
    try {
      await axios.delete(`${API_BASE}/cart/${id}`);
      await get().fetchCart();
      toast.success("Mahsulot savatdan o'chirildi");
    } catch (error) {
      toast.error("O'chirishda xatolik");
    }
  },

  // Savatni tozalash
  clearCart: async () => {
    try {
      const cartItems = get().cart;
      for (const item of cartItems) {
        await axios.delete(`${API_BASE}/cart/${item.id}`);
      }
      set({ cart: [], totalItems: 0, totalPrice: 0 });
      toast.success("Savat tozalandi");
    } catch (error) {
      console.error(error);
    }
  }
}));