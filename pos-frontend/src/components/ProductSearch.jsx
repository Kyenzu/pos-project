import React, { useState } from 'react';

function ProductSearch({ products, onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (product.sku && product.sku.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (product.barcode && product.barcode.includes(searchTerm));

    const matchesCategory = selectedCategory === 'all' || product.category_id === parseInt(selectedCategory);

    return matchesSearch && matchesCategory && product.is_active;
  });

  const categories = [...new Set(products.map(p => p.category_id))];

  return (
    <div className="product-search">
      <div className="search-controls">
        <input
          type="text"
          placeholder="Search by name, SKU, or barcode..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="category-filter"
        >
          <option value="all">All Categories</option>
          {categories.map(catId => (
            <option key={catId} value={catId}>
              Category {catId}
            </option>
          ))}
        </select>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} className={`product-card ${product.isLowStock ? 'low-stock' : ''}`}>
              <div className="product-header">
                <h3>{product.name}</h3>
                {product.isLowStock && <span className="low-stock-badge">Low Stock</span>}
              </div>

              <div className="product-details">
                <p className="sku">SKU: {product.sku}</p>
                <p className="barcode">Barcode: {product.barcode}</p>
                <p className="description">{product.description}</p>
                <div className="price-info">
                  <span className="price">₱{product.price}</span>
                  <span className="stock">Stock: {product.quantity}</span>
                </div>
              </div>

              <button
                onClick={() => onAddToCart(product)}
                className="btn-add-to-cart"
                disabled={product.quantity <= 0}
              >
                {product.quantity <= 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>
          ))
        ) : (
          <div className="no-products">
            <p>No products found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductSearch;