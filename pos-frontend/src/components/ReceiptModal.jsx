import React from 'react';

function ReceiptModal({ sale, onClose }) {
  const handlePrint = () => {
    window.print();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="modal-overlay">
      <div className="receipt-modal">
        <div className="modal-header">
          <h2>🧾 Receipt</h2>
          <button onClick={onClose} className="close-btn">×</button>
        </div>

        <div className="receipt-content">
          <div className="receipt-header">
            <h1>YOUR STORE NAME</h1>
            <p>123 Business Street, City, Philippines</p>
            <p>Phone: +63 123 456 7890</p>
          </div>

          <div className="receipt-details">
            <div className="receipt-row">
              <span>Receipt #:</span>
              <span>{sale.receipt_number || 'TEMP-001'}</span>
            </div>
            <div className="receipt-row">
              <span>Date:</span>
              <span>{formatDate(sale.transaction_date)}</span>
            </div>
            <div className="receipt-row">
              <span>Cashier:</span>
              <span>System Admin</span>
            </div>
            {sale.customer && (
              <div className="receipt-row">
                <span>Customer:</span>
                <span>{sale.customer.name}</span>
              </div>
            )}
          </div>

          <div className="receipt-items">
            <table className="items-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Discount</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {sale.saleItems?.map((item, index) => (
                  <tr key={index}>
                    <td>{item.item?.name || 'Unknown Item'}</td>
                    <td>{item.quantity}</td>
                    <td>₱{item.unit_price}</td>
                    <td>₱{item.discount}</td>
                    <td>₱{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="receipt-totals">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>₱{sale.subtotal}</span>
            </div>
            <div className="total-row">
              <span>VAT (12%):</span>
              <span>₱{sale.tax_amount}</span>
            </div>
            <div className="total-row grand-total">
              <span>TOTAL:</span>
              <span>₱{sale.total_amount}</span>
            </div>
          </div>

          <div className="payment-info">
            <p>Payment Method: {sale.payment_method}</p>
            {sale.payment_details?.cash_received && (
              <p>Cash Received: ₱{sale.payment_details.cash_received}</p>
            )}
            {sale.payment_details?.change && (
              <p>Change: ₱{sale.payment_details.change}</p>
            )}
          </div>

          <div className="receipt-footer">
            <p>Thank you for your business!</p>
            <p>This serves as your official receipt.</p>
            <p>VAT Registered: 123-456-789-000</p>
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={handlePrint} className="btn-print">
            🖨️ Print Receipt
          </button>
          <button onClick={onClose} className="btn-close">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReceiptModal;