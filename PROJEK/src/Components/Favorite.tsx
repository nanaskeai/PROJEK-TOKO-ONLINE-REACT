import React from 'react';
import { Link } from 'react-router-dom';

import { useProduct } from '../data/ProductsContext'; // Gunakan Context

const Favorite: React.FC = () => {
  const { products } = useProduct(); // buat ngmbil data dari context


  const indoorPlants = products.slice(0, 2);   // Produk 1 & 2, ada di ProductContext
  const outdoorPlants = products.slice(2, 4);  // Produk 3 & 4

  return (
    <section className="favorite">
      <h2>Our Favorite Picks</h2>

      <div className="category-section">
        <div className="category-header">
          <h3>Indoor Plants</h3>
          <Link to="/categories/indoor" className="show-all">Show All</Link>
        </div>
        <div className="products">
          {indoorPlants.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.img} alt={product.name} />
              <h4>{product.name}</h4>
              <p>{product.price}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="category-section">
        <div className="category-header">
          <h3>Outdoor Plants</h3>
          <Link to="/categories/outdoor" className="show-all">Show All</Link>
        </div>
        <div className="products">
          {outdoorPlants.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.img} alt={product.name} />
              <h4>{product.name}</h4>
              <p>{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Favorite;
