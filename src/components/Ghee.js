import React, { useState, useEffect } from 'react';
import Header from './Header';
import '../styles/App.css';

function Ghee() {
  const [quantities, setQuantities] = useState({
    'Ghee': 1,
    'Milk Cream': 1
  });
  const [stockStatus, setStockStatus] = useState({});

  useEffect(() => {
    const savedStock = JSON.parse(localStorage.getItem('stockStatus'));
    if (savedStock) {
      setStockStatus(savedStock);
    }
  }, []);

  const isAvailable = (itemName) => stockStatus[itemName] !== false;

  const updateQuantity = (item, change) => {
    setQuantities(prev => ({
      ...prev,
      [item]: Math.max(1, prev[item] + change)
    }));
  };

  const addToCart = (item, price, unit) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find((p) => p.name === item);
    const qty = quantities[item];
    
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ name: item, price: Number(price), qty: qty, unit: unit });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${qty} ${unit} of ${item} added to cart!`);
    setQuantities(prev => ({ ...prev, [item]: 1 }));
  };

  return (
    <div>
      <Header />
      <main>
        <div className="products">
          <div className={`product ${isAvailable('Ghee') ? '' : 'out-of-stock'}`}>
            <img src="ghee.jpg" alt="Ghee" />
            {!isAvailable('Ghee') && (
              <p className="stock-badge out-of-stock">Not Available</p>
            )}
            <h3>Pure Ghee</h3>
            <p className="price">₹500 / kg</p>
            <p className="description">100% pure homemade ghee</p>
            <div className="quantity-selector">
              <button
                onClick={() => updateQuantity('Ghee', -1)}
                disabled={!isAvailable('Ghee')}
              >
                -
              </button>
              <span>{quantities['Ghee']} kg</span>
              <button
                onClick={() => updateQuantity('Ghee', 1)}
                disabled={!isAvailable('Ghee')}
              >
                +
              </button>
            </div>
            <button
              className={`btn-cart ${!isAvailable('Ghee') ? 'btn-disabled' : ''}`}
              onClick={() => addToCart('Ghee', 500, 'kg')}
              disabled={!isAvailable('Ghee')}
            >
              Add to Cart
            </button>
          </div>
          <div className={`product ${isAvailable('Milk Cream') ? '' : 'out-of-stock'}`}>
            <img src="cream.jpg" alt="Milk Cream" />
            {!isAvailable('Milk Cream') && (
              <p className="stock-badge out-of-stock">Not Available</p>
            )}
            <h3>Milk Cream</h3>
            <p className="price">₹150 / 500g</p>
            <p className="description">Fresh milk cream</p>
            <div className="quantity-selector">
              <button
                onClick={() => updateQuantity('Milk Cream', -1)}
                disabled={!isAvailable('Milk Cream')}
              >
                -
              </button>
              <span>{quantities['Milk Cream']} pack</span>
              <button
                onClick={() => updateQuantity('Milk Cream', 1)}
                disabled={!isAvailable('Milk Cream')}
              >
                +
              </button>
            </div>
            <button
              className={`btn-cart ${!isAvailable('Milk Cream') ? 'btn-disabled' : ''}`}
              onClick={() => addToCart('Milk Cream', 150, 'pack')}
              disabled={!isAvailable('Milk Cream')}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Ghee;
