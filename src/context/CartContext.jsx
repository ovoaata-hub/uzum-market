import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // LocalStorage bilan saqlash
  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) setCartItems(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);
    
  const addToCart = (product, category = "default") => {
    const uniqueId = `${category}-${product.id}`;
    setCartItems(prev => {
      const existing = prev.find(item => item.uniqueId === uniqueId);
      if (existing) {
        return prev.map(item =>
          item.uniqueId === uniqueId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1, uniqueId }];
    });
  };


  // Quantity oshirish
  const increaseQuantity = (uniqueId) => {
    setCartItems(prev =>
      prev.map(item =>
        item.uniqueId === uniqueId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Quantity kamaytirish
  const decreaseQuantity = (uniqueId) => {
    setCartItems(prev =>
      prev
        .map(item =>
          item.uniqueId === uniqueId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  // Mahsulotni o‘chirish
  const removeItem = (uniqueId) => {
    setCartItems(prev => prev.filter(item => item.uniqueId !== uniqueId));
  };

  // Jami narh
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, increaseQuantity, decreaseQuantity, removeItem, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
};
