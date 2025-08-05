import React from 'react';
import { useProduct } from '../data/ProductsContext'; 

const Sale: React.FC = () => {
  const { products } = useProduct(); // biar bisaambil data dari context

  // Filter produk yang sedang diskon (punya oldPrice, ada diProductContext)
  const saleProducts = products.filter(product => product.oldPrice);

  return (
    <section id="sale" className="sale-section">
      <div className="sale-banner">
        <h2>Big Sale Is On!</h2>
        <p>Get up to 40% OFF on selected plants. Limited time only!</p>
        <a href="#shop" className="shop-now-btn">Shop Now</a>
      </div>

      <div className="sale-products product-grid">
        {saleProducts.map(product => (
          <div key={product.id} className="sale-card product-card">
            <img src={product.img} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="old-price" style={{ textDecoration: 'line-through', color: '#888' }}>
              {product.oldPrice}
            </p>
            <p className="sale-price" style={{ color: '#d32f2f', fontWeight: 'bold' }}>
              {product.price}
            </p>
            <button className="add-to-cart-btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Sale;
