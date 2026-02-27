import React, { useState, useEffect } from 'react';
import Header from './Header';
import '../styles/App.css';

function MySubscriptions() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [activeTab, setActiveTab] = useState('active');

  useEffect(() => {
    loadSubscriptions();
  }, []);

  const loadSubscriptions = () => {
    const subs = JSON.parse(localStorage.getItem('subscriptions')) || [];
    setSubscriptions(subs);
  };

  const cancelSubscription = (index) => {
    if (window.confirm('Are you sure you want to cancel this subscription?')) {
      const subs = [...subscriptions];
      subs[index].status = 'cancelled';
      subs[index].endDate = new Date().toISOString().split('T')[0];
      setSubscriptions(subs);
      localStorage.setItem('subscriptions', JSON.stringify(subs));
      alert('Subscription cancelled successfully');
    }
  };

  const pauseSubscription = (index) => {
    const subs = [...subscriptions];
    if (subs[index].status === 'paused') {
      subs[index].status = 'active';
      alert('Subscription resumed');
    } else {
      subs[index].status = 'paused';
      alert('Subscription paused');
    }
    setSubscriptions(subs);
    localStorage.setItem('subscriptions', JSON.stringify(subs));
  };

  const toggleAutoPay = (index) => {
    const subs = [...subscriptions];
    if (!subs[index].autoPayEnabled) {
      subs[index].autoPayEnabled = true;
      if (!subs[index].autoPayMethod) {
        subs[index].autoPayMethod = 'upi';
      }
      alert('AutoPay enabled for this subscription');
    } else {
      subs[index].autoPayEnabled = false;
      alert('AutoPay disabled for this subscription');
    }
    setSubscriptions(subs);
    localStorage.setItem('subscriptions', JSON.stringify(subs));
  };

  const updatePaymentMethod = (index, method) => {
    const subs = [...subscriptions];
    subs[index].paymentMethod = method;
    if (method === 'autopay') {
      subs[index].autoPayEnabled = true;
      subs[index].autoPayMethod = 'upi';
    } else {
      subs[index].autoPayEnabled = false;
    }
    setSubscriptions(subs);
    localStorage.setItem('subscriptions', JSON.stringify(subs));
  };

  const activeSubscriptions = subscriptions.filter(s => !s.status || s.status === 'active');
  const pausedSubscriptions = subscriptions.filter(s => s.status === 'paused');
  const cancelledSubscriptions = subscriptions.filter(s => s.status === 'cancelled');

  const renderSubscriptions = (subList) => {
    if (subList.length === 0) {
      return <p className="empty-message">No subscriptions found</p>;
    }

    return subList.map((sub, index) => (
      <div key={index} className="subscription-card">
        <div className="sub-header">
          <h3>{sub.name}</h3>
          <span className={`status-badge ${sub.status || 'active'}`}>
            {sub.status || 'active'}
          </span>
        </div>
        <div className="sub-details">
          <p><strong>Quantity:</strong> {sub.qty} litre(s)</p>
          <p><strong>Price:</strong> ₹{sub.price} per litre</p>
          <p><strong>Frequency:</strong> {sub.frequency === 'daily' ? 'Daily' : 'Weekly'}</p>
          <p><strong>Total:</strong> ₹{sub.price * sub.qty} / day</p>
          {sub.frequency === 'daily' && (sub.autoPayEnabled || sub.paymentMethod === 'autopay') && (
            <p><strong>Payment Method:</strong> AutoPay (Daily)</p>
          )}
          {sub.frequency === 'daily' && !(sub.autoPayEnabled || sub.paymentMethod === 'autopay') && (
            <div className="sub-payment-method">
              <label><strong>Payment Method:</strong></label>
              <select
                className="sub-payment-select"
                value={sub.paymentMethod || 'upi'}
                onChange={(e) => updatePaymentMethod(subscriptions.indexOf(sub), e.target.value)}
              >
                <option value="upi">UPI (Manual Pay)</option>
                <option value="autopay">AutoPay (Daily)</option>
              </select>
            </div>
          )}
          <p><strong>AutoPay:</strong> {sub.autoPayEnabled ? `Enabled (${(sub.autoPayMethod || 'upi').toUpperCase()})` : 'Disabled'}</p>
          <p><strong>Start Date:</strong> {sub.startDate}</p>
          {sub.endDate && <p><strong>End Date:</strong> {sub.endDate}</p>}
        </div>
        <div className="sub-actions">
          {(!sub.status || sub.status === 'active') && (
            <>
              <button 
                className="btn-pause"
                onClick={() => pauseSubscription(subscriptions.indexOf(sub))}
              >
                ⏸️ Pause
              </button>
              <button 
                className="btn-cancel"
                onClick={() => cancelSubscription(subscriptions.indexOf(sub))}
              >
                ❌ Cancel
              </button>
            </>
          )}
          {sub.status === 'paused' && (
            <button 
              className="btn-resume"
              onClick={() => pauseSubscription(subscriptions.indexOf(sub))}
            >
              ▶️ Resume
            </button>
          )}
        </div>
      </div>
    ));
  };

  return (
    <div>
      <Header />
      <div className="container">
        <h1>📅 My Subscriptions</h1>
        
        <div className="subscription-tabs">
          <button 
            className={activeTab === 'active' ? 'tab-active' : ''}
            onClick={() => setActiveTab('active')}
          >
            Active ({activeSubscriptions.length})
          </button>
          <button 
            className={activeTab === 'paused' ? 'tab-active' : ''}
            onClick={() => setActiveTab('paused')}
          >
            Paused ({pausedSubscriptions.length})
          </button>
          <button 
            className={activeTab === 'cancelled' ? 'tab-active' : ''}
            onClick={() => setActiveTab('cancelled')}
          >
            Cancelled ({cancelledSubscriptions.length})
          </button>
        </div>

        <div className="subscriptions-list">
          {activeTab === 'active' && renderSubscriptions(activeSubscriptions)}
          {activeTab === 'paused' && renderSubscriptions(pausedSubscriptions)}
          {activeTab === 'cancelled' && renderSubscriptions(cancelledSubscriptions)}
        </div>

        <div className="subscription-info">
          <h3>ℹ️ About Subscriptions</h3>
          <ul>
            <li>Daily milk delivery at your doorstep</li>
            <li>Pause or cancel anytime</li>
            <li>Flexible delivery slots</li>
            <li>Fresh quality guaranteed</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default MySubscriptions;
