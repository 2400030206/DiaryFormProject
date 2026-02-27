import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PaymentMethod from './PaymentMethod';
import '../styles/App.css';

function Cart() {
  const [cart, setCart] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [locationType, setLocationType] = useState('manual');
  const [currentLocation, setCurrentLocation] = useState(null);
  const [orderSummary, setOrderSummary] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('Morning (6-8 AM)');
  const [showPayment, setShowPayment] = useState(false);

  const deliverySlots = [
    'Morning (6-8 AM)',
    'Morning (8-10 AM)',
    'Evening (4-6 PM)',
    'Evening (6-8 PM)'
  ];

  useEffect(() => {
    loadCart();
    loadProfile();
  }, []);

  const loadCart = () => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(storedCart);
  };

  const loadProfile = () => {
    const profile = JSON.parse(localStorage.getItem('userProfile'));
    const locType = localStorage.getItem('locationType') || 'manual';
    const currentLoc = JSON.parse(localStorage.getItem('currentLocation'));
    
    setLocationType(locType);
    if (currentLoc) {
      setCurrentLocation(currentLoc);
    }

    if (profile) {
      setName(profile.name || '');
      setPhone(profile.phone || '');
      
      if (locType === 'current' && currentLoc) {
        // Use GPS coordinates
        setAddress(`GPS: Lat ${currentLoc.latitude}, Lng ${currentLoc.longitude}`);
      } else if (profile.address) {
        // Use manual address
        const addr = `${profile.address.street}, ${profile.address.area}, ${profile.address.city} - ${profile.address.pincode}`;
        setAddress(addr);
      }
    }
  };

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const updateQuantity = (index, newQty) => {
    if (newQty < 1) return;
    const updatedCart = [...cart];
    updatedCart[index].qty = newQty;
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  };

  const getCartSummary = () => {
    return cart.map((item) => `${item.name} (x${item.qty})`).join(', ');
  };

  const validateCheckout = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    if (!address) {
      alert('Please add delivery address in your profile first!');
      return;
    }

    // Show payment section
    setShowPayment(true);
    // Scroll to payment section
    setTimeout(() => {
      document.getElementById('payment-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handlePaymentComplete = async (paymentInfo) => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const totalAmount = getCartTotal();
    const userId = localStorage.getItem('userId') || 1;

    // Save order to order history
    const order = {
      orderId: `ORD${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      customerName: name,
      customerPhone: phone,
      deliveryAddress: address,
      locationType: locationType,
      items: cart,
      total: totalAmount,
      slot: selectedSlot,
      paymentMethod: paymentInfo.method,
      transactionId: paymentInfo.transactionId,
      paymentStatus: paymentInfo.status,
      status: paymentInfo.status === 'success' ? 'confirmed' : 'pending'
    };

    const orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
    orderHistory.unshift(order);
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

    try {
      const res = await fetch('http://localhost:3000/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: userId,
          items: cart,
          total: totalAmount,
          slot: selectedSlot,
          payment_method: paymentInfo.method,
          transaction_id: paymentInfo.transactionId,
        }),
      });

      const result = await res.json();
      if (!result.success) {
        alert('Order failed: ' + result.error);
        return;
      }
    } catch (err) {
      console.error('Order error:', err);
      // Continue even if backend fails, since we saved locally
    }

    setOrderSummary({
      ...order
    });

    localStorage.removeItem('cart');
    setCart([]);
    alert('✅ Order placed successfully!');
  };

  return (
    <div className="container">
      <h1>🛒 Your Cart</h1>

      {cart.length === 0 && !orderSummary ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <Link to="/milk" className="btn-continue">Continue Shopping</Link>
        </div>
      ) : !orderSummary ? (
        <>
          <table id="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>
                    <div className="cart-qty-control">
                      <button onClick={() => updateQuantity(index, item.qty - 1)}>-</button>
                      <span>{item.qty} {item.unit || 'L'}</span>
                      <button onClick={() => updateQuantity(index, item.qty + 1)}>+</button>
                    </div>
                  </td>
                  <td>₹{item.price}</td>
                  <td>₹{item.price * item.qty}</td>
                  <td>
                    <button 
                      className="btn-remove"
                      onClick={() => removeFromCart(index)}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-total">
            <h3>Total Amount: ₹{getCartTotal()}</h3>
          </div>

          <h2>📦 Checkout Details</h2>
          <form onSubmit={validateCheckout} className="checkout-form">
            <div className="form-row">
              <div className="form-col">
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-col">
                <label htmlFor="phone">Phone Number:</label>
                <input
                  type="tel"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  pattern="[0-9]{10}"
                  required
                />
              </div>
            </div>

            <label htmlFor="address">🏠 Delivery Address:</label>
            <textarea
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows="3"
              required
            />
            {!address && (
              <p className="address-hint">
                ⚠️ Please add your address in <Link to="/profile">Profile</Link>
              </p>
            )}

            <label>🕐 Select Delivery Slot:</label>
            <div className="delivery-slots">
              {deliverySlots.map((slot, index) => (
                <div
                  key={index}
                  className={`slot ${selectedSlot === slot ? 'selected' : ''}`}
                  onClick={() => setSelectedSlot(slot)}
                >
                  {slot}
                </div>
              ))}
            </div>

            {!showPayment && (
              <button type="submit" className="btn-checkout">
                Proceed to Payment →
              </button>
            )}
          </form>

          {showPayment && (
            <div id="payment-section">
              <PaymentMethod 
                onPaymentComplete={handlePaymentComplete}
                totalAmount={getCartTotal()}
              />
            </div>
          )}
        </>
      ) : (
        <div id="order-summary" style={{ display: 'block' }}>
          <h2>✅ Order Confirmed!</h2>
          <div className="success-message">
            <p>Thank you for your order!</p>
            <p>Order ID: <strong>{orderSummary.orderId}</strong></p>
          </div>
          <ul>
            <li><strong>Name:</strong> {orderSummary.customerName}</li>
            <li><strong>Phone:</strong> {orderSummary.customerPhone}</li>
            <li><strong>Delivery Address:</strong> {orderSummary.deliveryAddress}</li>
            <li><strong>Delivery Slot:</strong> {orderSummary.slot}</li>
            <li><strong>Items:</strong></li>
            <ul className="order-items-list">
              {orderSummary.items.map((item, idx) => (
                <li key={idx}>{item.name} × {item.qty} = ₹{item.price * item.qty}</li>
              ))}
            </ul>
            <li><strong>Total Amount:</strong> ₹{orderSummary.total}</li>
            <li><strong>Payment Method:</strong> {orderSummary.paymentMethod}</li>
            {orderSummary.transactionId && (
              <li><strong>Transaction ID:</strong> {orderSummary.transactionId}</li>
            )}
            <li><strong>Status:</strong> <span className="status-confirmed">{orderSummary.status === 'confirmed' ? 'Confirmed' : 'Pending'}</span></li>
          </ul>
          <div className="order-actions">
            <Link to="/orders" className="btn-view-orders">View All Orders</Link>
            <Link to="/milk" className="btn-continue">Continue Shopping</Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
