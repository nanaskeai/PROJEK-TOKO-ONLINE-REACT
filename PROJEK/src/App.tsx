import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

import Header from './Components/Header';
import HeroSection from './Components/HeroSection';
import BestSeller from './Components/BestSeller';
import NewsletterSignup from './Components/NewsLetterSignup';
import PromoSection from './Components/PromoSection';
import Testimonials from './Components/Testimonials';
import Footer from './Components/Footer';
import Sale from './Components/Sale';
import Favorite from './Components/Favorite';


// Import ProductProvider
import { ProductProvider } from './data/ProductsContext';
import Cart from './Components/Cart';
import Checkout from './Pages/Checkout';
import Profile from './Components/Profile';

const App: React.FC = () => {
  return (
    <ProductProvider>
      <div className="App">
        {/* Header di luar Routes agar selalu muncul */}
        <Header />

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <main>
                  <HeroSection />
                  <BestSeller />
                  <NewsletterSignup />
                  <PromoSection />
                  <Testimonials />
                </main>
                <Footer />
              </>
            }
          />

          {/* Sale Page */}
          <Route
            path="/sale"
            element={
              <>
                <main>
                  <Sale />
                </main>
                <Footer />
              </>
            }
          />

          {/* Favorite Page */}
          <Route
            path="/favorite"
            element={
              <>
                <main>
                  <Favorite />
                </main>
                <Footer />
              </>
            }
          />

          <Route path="/cart"element={<><main><Cart /></main><Footer /></>} />
          
          <Route path="/checkout" element={<Checkout />} />

        <Route path="/profile" element={<Profile />} />

        </Routes>
      </div>
    </ProductProvider>
  );
};

export default App;
