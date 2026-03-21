import React, { createContext, useState, useEffect, useContext } from 'react';
import { getCart } from '../utils/storage';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Hàm làm mới dữ liệu từ Storage vào State chung
  const refreshCart = async () => {
    const data = await getCart();
    setCart(data);
  };

  useEffect(() => { refreshCart(); }, []);

  return (
    <CartContext.Provider value={{ cart, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);