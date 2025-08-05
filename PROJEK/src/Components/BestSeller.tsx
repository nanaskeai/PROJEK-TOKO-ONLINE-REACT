import React from 'react';
import { useProduct } from '../data/ProductsContext';
import { useCart } from 'react-use-cart';

const BestSeller: React.FC = () => {
  const { products } = useProduct();
  const { addItem } = useCart();

  return (
    <section className="bestseller-section">
      <h2 className="section-title">Best Seller</h2>
      <div className="product-grid">
        {products.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.img} alt={product.name} className="product-image" />
            <h3 className="product-name">{product.name}</h3>
            <p className="product-price">{product.price}</p>
            <button
              className="add-to-cart-btn"
              onClick={() =>
                addItem({
                  id: String(product.id),
                  name: product.name,
                  price: Number(product.price.replace('$', '')),
                  img: product.img,
                })
              }
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSeller;
