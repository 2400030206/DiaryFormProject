import React, { useState, useEffect } from 'react';
import '../styles/App.css';

function AdminDashboard() {
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [orders, setOrders] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [stockStatus, setStockStatus] = useState({});
  const [activeTab, setActiveTab] = useState('orders');

  const loadData = () => {
    // Load all orders from localStorage (in production, fetch from backend)
    const orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
    const allSubscriptions = JSON.parse(localStorage.getItem('subscriptions')) || [];
    const savedStock = JSON.parse(localStorage.getItem('stockStatus'));
    const stockData = savedStock || getDefaultStock();
    if (!savedStock) {
      localStorage.setItem('stockStatus', JSON.stringify(stockData));
    }
    setOrders(orderHistory);
    setSubscriptions(allSubscriptions);
    setStockStatus(stockData);
  };

  useEffect(() => {
    // Check if already authenticated
    const auth = sessionStorage.getItem('adminAuth');
    if (auth === 'true') {
      setIsAuthenticated(true);
      loadData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple password check (in production, use proper backend authentication)
    const allowedEmail = 'admin@dairyfarm.com';
    const allowedPassword = 'admin123';

    if (adminEmail === allowedEmail && adminPassword === allowedPassword) {
      setIsAuthenticated(true);
      sessionStorage.setItem('adminAuth', 'true');
      loadData();
    } else {
      alert('❌ Invalid admin email or password');
    }
  };

  const getDefaultStock = () => ({
    'Cow Milk': true,
    'Buffalo Milk': true,
    'Ghee': true,
    'Milk Cream': true
  });

  const updateOrderStatus = (index, newStatus) => {
    const updatedOrders = [...orders];
    updatedOrders[index].status = newStatus;
    setOrders(updatedOrders);
    localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));
    alert(`Order status updated to: ${newStatus}`);
  };

  const getTodayRevenue = () => {
    const today = new Date().toISOString().split('T')[0];
    return orders
      .filter(order => order.date === today)
      .reduce((sum, order) => sum + order.total, 0);
  };

  const getActiveSubscriptionsCount = () => {
    return subscriptions.filter(s => !s.status || s.status === 'active').length;
  };

  const getDailySubscriptionRevenue = () => {
    return subscriptions
      .filter(s => !s.status || s.status === 'active')
      .reduce((sum, sub) => sum + (sub.price * sub.qty), 0);
  };

  const toggleStock = (itemName) => {
    const updatedStock = {
      ...stockStatus,
      [itemName]: !stockStatus[itemName]
    };
    setStockStatus(updatedStock);
    localStorage.setItem('stockStatus', JSON.stringify(updatedStock));
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="admin-login-box">
          <div className="admin-login-header">
            <h1>🏪 Dairy Farm Owner Dashboard</h1>
            <p>Admin Access Only</p>
          </div>
          <form onSubmit={handleLogin}>
            <label>Admin Email:</label>
            <input
              type="email"
              value={adminEmail}
              onChange={(e) => setAdminEmail(e.target.value)}
              placeholder="admin@dairyfarm.com"
              required
              autoFocus
            />
            <label>Admin Password:</label>
            <input
              type="password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              placeholder="Enter your admin password"
              required
            />
            <button type="submit">🔓 Access Dashboard</button>
            <p className="admin-hint">Use: admin@dairyfarm.com / admin123</p>
          </form>
          <div className="admin-login-footer">
            <p>🔐 Secure Authentication Required</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>👨‍💼 Dairy Farm Admin Dashboard</h1>
        <button 
          onClick={() => {
            if (window.confirm('Are you sure you want to logout?')) {
              sessionStorage.removeItem('adminAuth');
              window.location.href = '/';
            }
          }}
          className="btn-logout"
        >
          🚪 Logout
        </button>
      </header>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>📊 Today's Revenue</h3>
          <p className="stat-value">₹{getTodayRevenue()}</p>
        </div>
        <div className="stat-card">
          <h3>📅 Active Subscriptions</h3>
          <p className="stat-value">{getActiveSubscriptionsCount()}</p>
        </div>
        <div className="stat-card">
          <h3>💰 Daily Subscription Revenue</h3>
          <p className="stat-value">₹{getDailySubscriptionRevenue()}</p>
        </div>
        <div className="stat-card">
          <h3>📦 Total Orders</h3>
          <p className="stat-value">{orders.length}</p>
        </div>
      </div>

      <div className="admin-tabs">
        <button 
          className={activeTab === 'orders' ? 'tab-active' : ''}
          onClick={() => setActiveTab('orders')}
        >
          Orders Management
        </button>
        <button 
          className={activeTab === 'subscriptions' ? 'tab-active' : ''}
          onClick={() => setActiveTab('subscriptions')}
        >
          Subscriptions
        </button>
        <button 
          className={activeTab === 'stock' ? 'tab-active' : ''}
          onClick={() => setActiveTab('stock')}
        >
          Stock Management
        </button>
      </div>

      {activeTab === 'orders' && (
        <div className="admin-content">
          <h2>Recent Orders</h2>
          {orders.length === 0 ? (
            <p className="empty-message">No orders yet</p>
          ) : (
            <div className="admin-orders">
              {orders.map((order, index) => (
                <div key={index} className="admin-order-card">
                  <div className="order-info">
                    <h3>Order #{order.orderId || `ORD${1000 + index}`}</h3>
                    <p><strong>Date:</strong> {order.date}</p>
                    <p><strong>Customer:</strong> {order.customerName}</p>
                    <p><strong>Phone:</strong> {order.customerPhone}</p>
                    <p><strong>Total:</strong> ₹{order.total}</p>
                    <p><strong>Slot:</strong> {order.slot}</p>
                    <p><strong>Items:</strong></p>
                    <ul>
                      {order.items && order.items.map((item, idx) => (
                        <li key={idx}>{item.name} × {item.qty}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="order-actions">
                    <select 
                      value={order.status || 'confirmed'}
                      onChange={(e) => updateOrderStatus(index, e.target.value)}
                      className="status-select"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="out-for-delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'subscriptions' && (
        <div className="admin-content">
          <h2>Customer Subscriptions</h2>
          {subscriptions.length === 0 ? (
            <p className="empty-message">No subscriptions yet</p>
          ) : (
            <div className="admin-subscriptions">
              {subscriptions.map((sub, index) => (
                <div key={index} className="admin-sub-card">
                  <h3>{sub.name}</h3>
                  <p><strong>Customer:</strong> {sub.customerName || 'N/A'}</p>
                  <p><strong>Email:</strong> {sub.customerEmail || 'N/A'}</p>
                  <p><strong>Phone:</strong> {sub.customerPhone || 'N/A'}</p>
                  {sub.deliveryAddress && (
                    <p><strong>Address:</strong> {sub.deliveryAddress}</p>
                  )}
                  {sub.locationType && (
                    <p><strong>Location Type:</strong> {sub.locationType === 'current' ? 'GPS' : 'Manual'}</p>
                  )}
                  <p><strong>Quantity:</strong> {sub.qty} L/day</p>
                  <p><strong>Price:</strong> ₹{sub.price * sub.qty}/day</p>
                  <p><strong>Frequency:</strong> {sub.frequency}</p>
                  <p><strong>Start Date:</strong> {sub.startDate}</p>
                  <span className={`status-badge ${sub.status || 'active'}`}>
                    {sub.status || 'active'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'stock' && (
        <div className="admin-content">
          <h2>Stock Management</h2>
          <div className="admin-stock-grid">
            {Object.keys(stockStatus).map((itemName) => (
              <div key={itemName} className="admin-stock-card">
                <div>
                  <h3>{itemName}</h3>
                  <span className={`stock-badge ${stockStatus[itemName] ? 'in-stock' : 'out-of-stock'}`}>
                    {stockStatus[itemName] ? 'In Stock' : 'Not Available'}
                  </span>
                </div>
                <button
                  className={`btn-stock-toggle ${stockStatus[itemName] ? 'stock-on' : 'stock-off'}`}
                  onClick={() => toggleStock(itemName)}
                >
                  {stockStatus[itemName] ? 'Mark Unavailable' : 'Mark Available'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
