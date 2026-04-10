import React, { useState } from 'react';

function PaymentModal({ total, onPayment, onClose }) {
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [cashReceived, setCashReceived] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [gcashRef, setGcashRef] = useState('');
  const [splitPayments, setSplitPayments] = useState([]);

  const paymentMethods = [
    { value: 'cash', label: '💵 Cash', icon: '💵' },
    { value: 'card', label: '💳 Card', icon: '💳' },
    { value: 'gcash', label: '📱 GCash/Maya', icon: '📱' },
    { value: 'split', label: '🔀 Split Payment', icon: '🔀' },
  ];

  const calculateChange = () => {
    const received = parseFloat(cashReceived) || 0;
    return Math.max(0, received - total);
  };

  const handleSplitPayment = () => {
    // This would be more complex in a real implementation
    // For now, just handle basic split
    setSplitPayments([
      { method: 'cash', amount: total / 2 },
      { method: 'card', amount: total / 2 }
    ]);
  };

  const handlePayment = () => {
    let paymentDetails = {};

    switch (paymentMethod) {
      case 'cash':
        if (parseFloat(cashReceived) < total) {
          alert('Insufficient cash received!');
          return;
        }
        paymentDetails = {
          cash_received: parseFloat(cashReceived),
          change: calculateChange()
        };
        break;
      case 'card':
        if (!cardNumber) {
          alert('Please enter card number!');
          return;
        }
        paymentDetails = { card_number: cardNumber };
        break;
      case 'gcash':
        if (!gcashRef) {
          alert('Please enter GCash reference number!');
          return;
        }
        paymentDetails = { gcash_reference: gcashRef };
        break;
      case 'split':
        paymentDetails = { split_payments: splitPayments };
        break;
    }

    onPayment({
      method: paymentMethod,
      details: paymentDetails
    });
  };

  return (
    <div className="modal-overlay">
      <div className="payment-modal">
        <div className="modal-header">
          <h2>💰 Payment</h2>
          <button onClick={onClose} className="close-btn">×</button>
        </div>

        <div className="modal-body">
          <div className="total-amount">
            <h3>Total Amount: ₱{total.toFixed(2)}</h3>
          </div>

          <div className="payment-methods">
            {paymentMethods.map(method => (
              <button
                key={method.value}
                className={`payment-method-btn ${paymentMethod === method.value ? 'active' : ''}`}
                onClick={() => setPaymentMethod(method.value)}
              >
                {method.icon} {method.label}
              </button>
            ))}
          </div>

          <div className="payment-details">
            {paymentMethod === 'cash' && (
              <div className="cash-payment">
                <label>Cash Received:</label>
                <input
                  type="number"
                  step="0.01"
                  value={cashReceived}
                  onChange={(e) => setCashReceived(e.target.value)}
                  placeholder="0.00"
                />
                {cashReceived && (
                  <div className="change-amount">
                    Change: ₱{calculateChange().toFixed(2)}
                  </div>
                )}
              </div>
            )}

            {paymentMethod === 'card' && (
              <div className="card-payment">
                <label>Card Number:</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="Enter last 4 digits"
                  maxLength="4"
                />
              </div>
            )}

            {paymentMethod === 'gcash' && (
              <div className="gcash-payment">
                <label>Reference Number:</label>
                <input
                  type="text"
                  value={gcashRef}
                  onChange={(e) => setGcashRef(e.target.value)}
                  placeholder="GCash/Maya reference"
                />
              </div>
            )}

            {paymentMethod === 'split' && (
              <div className="split-payment">
                <p>Split payment between Cash and Card</p>
                <button onClick={handleSplitPayment} className="btn-split">
                  Split Equally
                </button>
                {splitPayments.length > 0 && (
                  <div className="split-details">
                    {splitPayments.map((payment, index) => (
                      <div key={index} className="split-item">
                        {payment.method}: ₱{payment.amount.toFixed(2)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn-cancel">Cancel</button>
          <button onClick={handlePayment} className="btn-pay">
            Complete Payment
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentModal;