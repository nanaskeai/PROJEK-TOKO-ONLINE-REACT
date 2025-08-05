import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from 'react-router-dom';
import { ProductProvider } from './data/ProductsContext.tsx'; 
import { CartProvider } from 'react-use-cart';



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
        <ProductProvider>
          <CartProvider>
              <App />
          </CartProvider>
        </ProductProvider>
    </BrowserRouter>
  </StrictMode>
);
