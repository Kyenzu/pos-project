import React from 'react';

function ProductList({ products, onAddToCart }) {
  return (
    <div className="product-list">
      <h2>Products</h2>
      <div className="products-grid">
        {products.length > 0 ? (
          products.map(product => (
            <div key={product.id} className="product-card">
              {product.image && (
                <div className="product-image">
                  <img 
                    src={`http://127.0.0.1:8000/storage/${product.image}`} 
                    alt={product.name}
                  />
                </div>
              )}
              <h3>{product.name}</h3>
              <p className="price">${parseFloat(product.price).toFixed(2)}</p>
              {product.description && (
                <p className="description">{product.description}</p>
              )}
              {product.quantity > 0 && (
                <p className="stock">In Stock: {product.quantity}</p>
              )}
              {product.quantity === 0 && (
                <p className="out-of-stock">Out of Stock</p>
              )}
              <button 
                onClick={() => onAddToCart(product)}
                className="btn-add-to-cart"
                disabled={product.quantity === 0}
              >
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p>No products available</p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
