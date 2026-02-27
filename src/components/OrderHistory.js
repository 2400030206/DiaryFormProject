import React, { useState, useEffect } from 'react';
import Header from './Header';
import '../styles/App.css';

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    // Load orders from localStorage
    const orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
    setOrders(orderHistory);
  };

  const getFilteredOrders = () => {
    if (filter === 'all') return orders;
    return orders.filter(order => order.status === filter);
  };

  const getStatusColor = (status) => {
    const colors = {
      'pending': '#ffc107',
      'confirmed': '#28a745',
      'out-for-delivery': '#17a2b8',
      'delivered': '#6c757d',
      'cancelled': '#dc3545'
    };
    return colors[status] || '#6c757d';
  };

  return (
    <div>
      <Header />
      <div className="container">
        <h1>📦 Order History</h1>
        
        <div className="order-filters">
          <button 
            className={filter === 'all' ? 'filter-active' : ''}
            onClick={() => setFilter('all')}
          >
            All Orders
          </button>
          <button 
            className={filter === 'confirmed' ? 'filter-active' : ''}
            onClick={() => setFilter('confirmed')}
          >
            Confirmed
          </button>
          <button 
            className={filter === 'delivered' ? 'filter-active' : ''}
            onClick={() => setFilter('delivered')}
          >
            Delivered
          </button>
        </div>

        {getFilteredOrders().length === 0 ? (
          <div className="empty-state">
            <p>📭 No orders yet</p>
            <p>Start ordering your favorite dairy products!</p>
          </div>
        ) : (
          <div className="orders-list">
            {getFilteredOrders().map((order, index) => (
              <div key={index} className="order-card">
                <div className="order-header">
                  <div>
                    <h3>Order #{order.orderId || `ORD${1000 + index}`}</h3>
                    <p className="order-date">{order.date}</p>
                  </div>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status || 'confirmed'}
                  </span>
                </div>
                
                <div className="order-items">
                  <h4>Items:</h4>
                  <ul>
                    {order.items && order.items.map((item, idx) => (
                      <li key={idx}>
                        {item.name} - {item.qty} {item.unit || 'L'} × ₹{item.price} = ₹{item.qty * item.price}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="order-details">
                  <p><strong>Delivery Slot:</strong> {order.slot}</p>
                  <p><strong>Payment:</strong> {order.paymentMethod}</p>
                  {order.transactionId && (
                    <p><strong>Transaction ID:</strong> {order.transactionId}</p>
                  )}
                  {order.locationType && (
                    <p><strong>Location Type:</strong> {order.locationType === 'current' ? '📍 GPS (Current Location)' : '🏠 Manual Address'}</p>
                  )}
                  <p className="order-total"><strong>Total:</strong> ₹{order.total}</p>
                </div>

                {order.deliveryAddress && (
                  <div className="order-address">
                    <p><strong>🏠 Delivery Address:</strong></p>
                    <p>{order.deliveryAddress}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderHistory;
