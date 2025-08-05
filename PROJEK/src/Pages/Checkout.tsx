import React, { useState } from 'react';
import { useCart } from 'react-use-cart';

const Checkout = () => {
  const { items, cartTotal, emptyCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    emptyCart();
  };

  return (
    <div className="checkout-container">
      {!orderPlaced ? (
        <>
          <div className="checkout-left">
            <h2>Shipping Information</h2>
            <form className="shipping-form">
              <div className="input-group">
                <input type="text" placeholder="First Name" required />
                <input type="text" placeholder="Last Name" required />
              </div>
              <input type="email" placeholder="Email" required />
              <input type="tel" placeholder="Phone" required />
              <input type="text" placeholder="Address" required />
              <input type="text" placeholder="Apartment, suite, etc. (optional)" />
              <input type="text" placeholder="City" required />
              <div className="input-group">
                <input type="text" placeholder="Postal Code" required />
                <select required>
                  <option value="">Select a country</option>
                  <option value="id">Indonesia</option>
                  <option value="my">Malaysia</option>
                  <option value="sg">Singapore</option>
                </select>
              </div>
              <label className="checkbox">
                <input type="checkbox" /> Save this information for next time
              </label>
            </form>
          </div>

          <div className="checkout-right">
            <h2>Order Summary</h2>
            <div className="order-list">
              {items.map((item) => (
                <div className="order-item" key={item.id}>
                  <img src={item.img} alt={item.name} />
                  <div className="item-details">
                    <p className="product-name">{item.name}</p>
                    <p className="product-price">${item.price} × {item.quantity}</p>
                  </div>
                  <p className="item-total">${item.price * (item.quantity || 1)}</p>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="line"><span>Subtotal</span><span>${cartTotal}</span></div>
              <div className="line"><span>Shipping</span><span>$5.00</span></div>
              <div className="line total"><span>Total</span><span>${(cartTotal + 5).toFixed(2)}</span></div>
            </div>

            <button className="place-order" onClick={handlePlaceOrder}>Place Order</button>
          </div>
        </>
      ) : (
        <div className="checkout-success">
          <h2>Pesanan Kamu Berhasil!</h2>
          <div className="order-list">
            {items.map((item) => (
              <div className="order-item" key={item.id}>
                <img src={item.img} alt={item.name} />
                <div className="item-details">
                  <p className="product-name">{item.name}</p>
                  <p className="product-price">Harga: ${item.price} × {item.quantity}</p>
                </div>
                <p className="status">Order berhasil!</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
