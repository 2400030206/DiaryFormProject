import React, { useState, useEffect } from 'react';
import Header from './Header';
import '../styles/App.css';

function Milk() {
  const [quantities, setQuantities] = useState({
    'Cow Milk': 1,
    'Buffalo Milk': 1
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

  const addToCart = (item, price) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find((p) => p.name === item);
    const qty = quantities[item];
    
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ name: item, price: Number(price), qty: qty });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${qty} litre(s) of ${item} added to cart!`);
    setQuantities(prev => ({ ...prev, [item]: 1 }));
  };

  const addSubscription = (item, price) => {
    const profile = JSON.parse(localStorage.getItem('userProfile')) || {};
    const email = localStorage.getItem('userEmail') || profile.email || '';
    const locationType = localStorage.getItem('locationType') || 'manual';
    const currentLocation = JSON.parse(localStorage.getItem('currentLocation'));
    const manualAddress = profile.address
      ? `${profile.address.street}, ${profile.address.area}, ${profile.address.city} - ${profile.address.pincode}`
      : '';
    const deliveryAddress = (locationType === 'current' && currentLocation)
      ? `GPS: Lat ${currentLocation.latitude}, Lng ${currentLocation.longitude}`
      : manualAddress;

    const subscription = {
      name: item,
      price: Number(price),
      qty: quantities[item],
      frequency: 'daily',
      startDate: new Date().toISOString().split('T')[0],
      customerName: profile.name || '',
      customerPhone: profile.phone || '',
      customerEmail: email,
      deliveryAddress: deliveryAddress,
      locationType: locationType,
      paymentMethod: 'upi',
      autoPayEnabled: false,
      autoPayMethod: 'upi'
    };
    
    const subscriptions = JSON.parse(localStorage.getItem('subscriptions')) || [];
    subscriptions.push(subscription);
    localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
    
    alert(`Daily subscription for ${quantities[item]} litre(s) of ${item} created!`);
  };

  return (
    <div>
      <Header />
      <main>
        <div className="products">
          <div className={`product ${isAvailable('Cow Milk') ? '' : 'out-of-stock'}`}>
            <img src="milk.jpg" alt="Cow Milk" />
            {!isAvailable('Cow Milk') && (
              <p className="stock-badge out-of-stock">Not Available</p>
            )}
            <h3>Cow Milk</h3>
            <p className="price">₹50 / litre</p>
            <p className="description">Fresh cow milk delivered daily</p>
            <div className="quantity-selector">
              <button
                onClick={() => updateQuantity('Cow Milk', -1)}
                disabled={!isAvailable('Cow Milk')}
              >
                -
              </button>
              <span>{quantities['Cow Milk']} L</span>
              <button
                onClick={() => updateQuantity('Cow Milk', 1)}
                disabled={!isAvailable('Cow Milk')}
              >
                +
              </button>
            </div>
            <div className="product-actions">
              <button
                className={`btn-cart ${!isAvailable('Cow Milk') ? 'btn-disabled' : ''}`}
                onClick={() => addToCart('Cow Milk', 50)}
                disabled={!isAvailable('Cow Milk')}
              >
                Add to Cart
              </button>
              <button
                className={`btn-subscribe ${!isAvailable('Cow Milk') ? 'btn-disabled' : ''}`}
                onClick={() => addSubscription('Cow Milk', 50)}
                disabled={!isAvailable('Cow Milk')}
              >
                📅 Subscribe
              </button>
            </div>
          </div>
          <div className={`product ${isAvailable('Buffalo Milk') ? '' : 'out-of-stock'}`}>
            <img src="buffalo-milk.jpg" alt="Buffalo Milk" />
            {!isAvailable('Buffalo Milk') && (
              <p className="stock-badge out-of-stock">Not Available</p>
            )}
            <h3>Buffalo Milk</h3>
            <p className="price">₹60 / litre</p>
            <p className="description">Rich buffalo milk delivered daily</p>
            <div className="quantity-selector">
              <button
                onClick={() => updateQuantity('Buffalo Milk', -1)}
                disabled={!isAvailable('Buffalo Milk')}
              >
                -
              </button>
              <span>{quantities['Buffalo Milk']} L</span>
              <button
                onClick={() => updateQuantity('Buffalo Milk', 1)}
                disabled={!isAvailable('Buffalo Milk')}
              >
                +
              </button>
            </div>
            <div className="product-actions">
              <button
                className={`btn-cart ${!isAvailable('Buffalo Milk') ? 'btn-disabled' : ''}`}
                onClick={() => addToCart('Buffalo Milk', 60)}
                disabled={!isAvailable('Buffalo Milk')}
              >
                Add to Cart
              </button>
              <button
                className={`btn-subscribe ${!isAvailable('Buffalo Milk') ? 'btn-disabled' : ''}`}
                onClick={() => addSubscription('Buffalo Milk', 60)}
                disabled={!isAvailable('Buffalo Milk')}
              >
                📅 Subscribe
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Milk;
