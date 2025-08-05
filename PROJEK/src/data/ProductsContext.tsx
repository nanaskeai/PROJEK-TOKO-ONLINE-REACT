import React, { createContext, useContext } from 'react';
import type { ReactNode } from 'react';

import product1 from '../assets/image/product1.jpg';
import product2 from '../assets/image/product2.jpg';
import product3 from '../assets/image/product3.jpg';
import product4 from '../assets/image/product4.jpeg';

export type Product = {
  id: number;
  name: string;
  price: string;
  oldPrice?: string;
  img: string;
};

// Produk statis
const products: Product[] = [
  { id: 1, name: 'Monstera Deliciosa', price: '$25.00', oldPrice: '$35.00', img: product1 },
  { id: 2, name: 'Snake Plant', price: '$22.00', img: product2 },
  { id: 3, name: 'Fiddle Leaf Fig', price: '$45.00', oldPrice: '$60.00', img: product3 },
  { id: 4, name: 'ZZ Plant', price: '$28.00', img: product4 },
];

// Tipe context
type ProductContextType = {
  products: Product[];
};

// Context
const ProductContext = createContext<ProductContextType | undefined>(undefined);

// Provider
export const ProductProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ProductContext.Provider value={{ products }}>
      {children}
    </ProductContext.Provider>
  );
};

// Hook untuk akses data produk
export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProduct must be used within ProductProvider');
  return context;
};
