import React from 'react';

function InventoryAlerts({ products }) {
  const lowStockProducts = products.filter(product =>
    product.isLowStock && product.is_active
  );

  if (lowStockProducts.length === 0) return null;

  return (
    <div className="inventory-alerts">
      <div className="alert-icon">⚠️</div>
      <div className="alert-content">
        <strong>Low Stock Alert:</strong>
        {lowStockProducts.slice(0, 3).map(product => (
          <span key={product.id} className="low-stock-item">
            {product.name} ({product.quantity} left)
          </span>
        ))}
        {lowStockProducts.length > 3 && (
          <span className="more-items">+{lowStockProducts.length - 3} more</span>
        )}
      </div>
    </div>
  );
}

export default InventoryAlerts;