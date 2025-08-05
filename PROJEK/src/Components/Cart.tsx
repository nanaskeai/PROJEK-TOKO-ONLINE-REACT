import React, { useState, useEffect } from 'react';
import { useCart } from 'react-use-cart';
import { Link } from 'react-router-dom';

const Cart: React.FC = () => {
  const {
    items,
    updateItemQuantity,
    removeItem,
    isEmpty,
  } = useCart();

  const [selectedItems, setSelectedItems] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const initialSelected = items.reduce((acc: { [key: string]: boolean }, item) => {
      acc[item.id] = true;
      return acc;
    }, {});
    setSelectedItems(initialSelected);
  }, [items]);

  const handleCheckboxChange = (itemId: string, isChecked: boolean) => {
    setSelectedItems(prev => ({
      ...prev,
      [itemId]: isChecked,
    }));
  };

  const selectedItemCount = items.filter(item => selectedItems[item.id]).length;
  const selectedCartTotal = items.reduce((total, item) => {
    if (selectedItems[item.id]) {
      return total + (item.price * (item.quantity ?? 1));
    }
    return total;
  }, 0);

  if (isEmpty) {
    return (
      <div className="cart-container">
        <p className="empty-cart">Keranjang kamu kosong.</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-page">
        <h2>Keranjang Belanja</h2>
        <div className="cart-items-container">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <input
                type="checkbox"
                checked={selectedItems[item.id] || false}
                onChange={(e) => handleCheckboxChange(item.id, e.target.checked)}
                className="item-checkbox"
              />
              <img src={item.img} alt={item.name} className="item-image" />
              <div className="item-details">
                <h4>{item.name}</h4>
                <p>Harga: Rp{item.price}</p>
                <div className="quantity-controls">
                  <button
                    onClick={() => {
                      if ((item.quantity ?? 1) > 1) {
                        updateItemQuantity(item.id, (item.quantity ?? 1) - 1);
                      }
                    }}
                  >
                    -
                  </button>
                  <span>{item.quantity ?? 1}</span>
                  <button onClick={() => updateItemQuantity(item.id, (item.quantity ?? 1) + 1)}>
                    +
                  </button>
                </div>
              </div>
              <button className="remove-btn" onClick={() => removeItem(item.id)}>
                Hapus
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="checkout-summary-block">
        <div className="summary-details">
          <p>Total Item Terpilih: <b>{selectedItemCount}</b></p>
          <p>Total Harga: <b>Rp{selectedCartTotal.toFixed(2)}</b></p>
        </div>
        <Link to="/checkout" className="checkout-button">
          Checkout ({selectedItemCount})
        </Link>
      </div>
    </div>
  );
};

export default Cart;