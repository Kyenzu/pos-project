import React, { useState } from 'react';

function Cart({ items, subtotal, tax, total, onUpdateItem, onRemoveItem, onCheckout, onClear }) {
  const [discountMode, setDiscountMode] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleQuantityChange = (id, type, newQuantity) => {
    if (newQuantity <= 0) {
      onRemoveItem(id, type);
    } else {
      onUpdateItem(id, type, { quantity: newQuantity });
    }
  };

  const handleDiscountChange = (id, type, discount) => {
    onUpdateItem(id, type, { discount: parseFloat(discount) || 0 });
  };

  const applyItemDiscount = () => {
    if (selectedItem) {
      const discountPercent = parseFloat(prompt('Enter discount percentage:'));
      if (!isNaN(discountPercent) && discountPercent >= 0 && discountPercent <= 100) {
        const item = items.find(i => i.id === selectedItem.id && i.type === selectedItem.type);
        const discountAmount = (item.price * item.quantity * discountPercent) / 100;
        handleDiscountChange(selectedItem.id, selectedItem.type, discountAmount);
      }
    }
    setSelectedItem(null);
  };

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>🛒 Shopping Cart</h2>
        <button onClick={onClear} className="btn-clear-cart">
          Clear All
        </button>
      </div>

      {items.length > 0 ? (
        <div className="cart-content">
          <div className="cart-items">
            {items.map(item => (
              <div
                key={`${item.type}-${item.id}`}
                className={`cart-item ${selectedItem?.id === item.id && selectedItem?.type === item.type ? 'selected' : ''}`}
                onClick={() => setSelectedItem({ id: item.id, type: item.type })}
              >
                <div className="item-info">
                  <div className="item-header">
                    <h4>{item.name}</h4>
                    <span className="item-type">{item.type === 'service' ? '🖨️' : '📦'}</span>
                  </div>

                  <div className="item-details">
                    <div className="quantity-controls">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuantityChange(item.id, item.type, item.quantity - 1);
                        }}
                        className="qty-btn"
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuantityChange(item.id, item.type, item.quantity + 1);
                        }}
                        className="qty-btn"
                      >
                        +
                      </button>
                    </div>

                    <div className="price-info">
                      <span className="unit-price">
                        ₱{(item.type === 'service' ? item.base_price : item.price).toFixed(2)}
                      </span>
                      {item.discount > 0 && (
                        <span className="discount">(-₱{item.discount.toFixed(2)})</span>
                      )}
                    </div>
                  </div>

                  {item.options && Object.keys(item.options).length > 0 && (
                    <div className="item-options">
                      {Object.entries(item.options).map(([key, value]) => (
                        <span key={key} className="option-tag">
                          {key}: {value}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="item-total">
                    ₱{((item.type === 'service' ? item.base_price : item.price) * item.quantity - item.discount).toFixed(2)}
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveItem(item.id, item.type);
                  }}
                  className="btn-remove"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="cart-actions">
            <button
              onClick={() => setDiscountMode(!discountMode)}
              className={`btn-discount ${discountMode ? 'active' : ''}`}
            >
              💰 Apply Discount
            </button>
            {discountMode && selectedItem && (
              <button onClick={applyItemDiscount} className="btn-apply-discount">
                Apply to Selected Item
              </button>
            )}
          </div>

          <div className="cart-totals">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>₱{subtotal.toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>VAT (12%):</span>
              <span>₱{tax.toFixed(2)}</span>
            </div>
            <div className="total-row grand-total">
              <span>TOTAL:</span>
              <span>₱{total.toFixed(2)}</span>
            </div>
          </div>

          <button onClick={onCheckout} className="btn-checkout">
            💳 Proceed to Payment
          </button>
        </div>
      ) : (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <p>Your cart is empty</p>
          <p>Add products or services to get started</p>
        </div>
      )}
    </div>
  );
}

export default Cart;
