import React, { useState } from 'react';
import '../styles/App.css';

function PaymentMethod({ onPaymentComplete, totalAmount }) {
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  const [processing, setProcessing] = useState(false);

  const handleUpiPayment = () => {
    if (!upiId) {
      alert('⚠️ Please enter your UPI ID');
      return;
    }
    
    setProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      onPaymentComplete({
        method: 'UPI',
        status: 'success',
        transactionId: `UPI${Date.now()}`,
        upiId: upiId
      });
    }, 2000);
  };

  const handleCardPayment = () => {
    if (!cardDetails.number || !cardDetails.name || !cardDetails.expiry || !cardDetails.cvv) {
      alert('⚠️ Please fill all card details');
      return;
    }
    
    if (cardDetails.number.length !== 16) {
      alert('⚠️ Invalid card number');
      return;
    }
    
    if (cardDetails.cvv.length !== 3) {
      alert('⚠️ Invalid CVV');
      return;
    }
    
    setProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      onPaymentComplete({
        method: 'Card',
        status: 'success',
        transactionId: `CARD${Date.now()}`,
        cardLast4: cardDetails.number.slice(-4)
      });
    }, 2000);
  };

  const handleCashPayment = () => {
    onPaymentComplete({
      method: 'Cash on Delivery',
      status: 'pending',
      transactionId: `COD${Date.now()}`
    });
  };

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\D/g, '');
    return cleaned.slice(0, 16);
  };

  const formatExpiry = (value) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  return (
    <div className="payment-section">
      <h3>💳 Select Payment Method</h3>
      
      <div className="payment-methods">
        <div 
          className={`payment-option ${paymentMethod === 'cash' ? 'selected' : ''}`}
          onClick={() => setPaymentMethod('cash')}
        >
          <div className="payment-icon">💵</div>
          <div className="payment-label">Cash on Delivery</div>
          <div className="payment-desc">Pay when you receive</div>
        </div>

        <div 
          className={`payment-option ${paymentMethod === 'upi' ? 'selected' : ''}`}
          onClick={() => setPaymentMethod('upi')}
        >
          <div className="payment-icon">📱</div>
          <div className="payment-label">UPI Payment</div>
          <div className="payment-desc">Google Pay, PhonePe, Paytm</div>
        </div>

        <div 
          className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}
          onClick={() => setPaymentMethod('card')}
        >
          <div className="payment-icon">💳</div>
          <div className="payment-label">Debit/Credit Card</div>
          <div className="payment-desc">Visa, Mastercard, RuPay</div>
        </div>
      </div>

      {/* Cash on Delivery */}
      {paymentMethod === 'cash' && (
        <div className="payment-details">
          <div className="cod-info">
            <h4>💵 Cash on Delivery</h4>
            <ul>
              <li>✓ Pay when your order arrives</li>
              <li>✓ No advance payment needed</li>
              <li>✓ Keep exact change ready</li>
              <li>✓ Amount to pay: <strong>₹{totalAmount}</strong></li>
            </ul>
          </div>
          <button 
            className="btn-payment" 
            onClick={handleCashPayment}
            disabled={processing}
          >
            {processing ? 'Processing...' : 'Confirm Order (Cash on Delivery)'}
          </button>
        </div>
      )}

      {/* UPI Payment */}
      {paymentMethod === 'upi' && (
        <div className="payment-details">
          <h4>📱 UPI Payment</h4>
          <div className="upi-section">
            <div className="upi-qr">
              <div className="qr-placeholder">
                <p>🏦</p>
                <p style={{fontSize: '12px', margin: '10px 0'}}>Scan QR Code</p>
              </div>
              <p className="upi-info"><strong>UPI ID:</strong> nageshwarrao@upi</p>
              <p className="upi-info"><strong>Amount:</strong> ₹{totalAmount}</p>
            </div>
            
            <div className="upi-divider">OR</div>
            
            <div className="upi-form">
              <label>Enter Your UPI ID:</label>
              <input
                type="text"
                placeholder="yourname@upi"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                disabled={processing}
              />
              <small>We'll send a payment request to your UPI app</small>
            </div>
          </div>
          <button 
            className="btn-payment" 
            onClick={handleUpiPayment}
            disabled={processing || !upiId}
          >
            {processing ? 'Processing Payment...' : `Pay ₹${totalAmount} via UPI`}
          </button>
        </div>
      )}

      {/* Card Payment */}
      {paymentMethod === 'card' && (
        <div className="payment-details">
          <h4>💳 Card Payment</h4>
          <div className="card-form">
            <div className="form-field">
              <label>Card Number:</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                value={cardDetails.number}
                onChange={(e) => setCardDetails({
                  ...cardDetails, 
                  number: formatCardNumber(e.target.value)
                })}
                maxLength="16"
                disabled={processing}
              />
            </div>

            <div className="form-field">
              <label>Cardholder Name:</label>
              <input
                type="text"
                placeholder="Name on card"
                value={cardDetails.name}
                onChange={(e) => setCardDetails({
                  ...cardDetails, 
                  name: e.target.value.toUpperCase()
                })}
                disabled={processing}
              />
            </div>

            <div className="form-row">
              <div className="form-field">
                <label>Expiry (MM/YY):</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={cardDetails.expiry}
                  onChange={(e) => setCardDetails({
                    ...cardDetails, 
                    expiry: formatExpiry(e.target.value)
                  })}
                  maxLength="5"
                  disabled={processing}
                />
              </div>

              <div className="form-field">
                <label>CVV:</label>
                <input
                  type="password"
                  placeholder="123"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({
                    ...cardDetails, 
                    cvv: e.target.value.replace(/\D/g, '').slice(0, 3)
                  })}
                  maxLength="3"
                  disabled={processing}
                />
              </div>
            </div>

            <div className="card-security">
              <p>🔒 Your card details are secure and encrypted</p>
            </div>
          </div>
          <button 
            className="btn-payment" 
            onClick={handleCardPayment}
            disabled={processing}
          >
            {processing ? 'Processing Payment...' : `Pay ₹${totalAmount}`}
          </button>
        </div>
      )}
    </div>
  );
}

export default PaymentMethod;
