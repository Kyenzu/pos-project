import React, { useState, useEffect } from 'react';
import { productService, categoryService } from '../services/productService';
import { adminAuthService } from '../services/authService';
import ProductForm from '../components/ProductForm';
import './AdminDashboard.css';

export default function AdminDashboard({ user, onLogout }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryDescription, setNewCategoryDescription] = useState('');
  const [categoryError, setCategoryError] = useState('');
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [productsData, categoriesData] = await Promise.all([
        productService.getAll(),
        categoryService.getAll(),
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleAddCategoryToggle = () => {
    setShowCategoryForm(!showCategoryForm);
    setCategoryError('');
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    setCategoryError('');

    if (!newCategoryName.trim()) {
      setCategoryError('Category name is required');
      return;
    }

    setCategoryLoading(true);
    try {
      await categoryService.create(newCategoryName.trim(), newCategoryDescription.trim());
      setNewCategoryName('');
      setNewCategoryDescription('');
      setShowCategoryForm(false);
      await loadData();
    } catch (err) {
      console.error('Error creating category:', err);
      setCategoryError('Failed to create category. Please try again.');
    } finally {
      setCategoryLoading(false);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.delete(id);
        setProducts(products.filter(p => p.id !== id));
      } catch (err) {
        console.error('Error deleting product:', err);
      }
    }
  };

  const handleFormSubmit = async (productData) => {
    try {
      if (editingProduct) {
        const updated = await productService.update(editingProduct.id, productData);
        setProducts(products.map(p => p.id === updated.id ? updated : p));
      } else {
        const newProduct = await productService.create(productData);
        setProducts([...products, newProduct]);
      }
      setShowForm(false);
      setEditingProduct(null);
    } catch (err) {
      console.error('Error saving product:', err);
      alert('Error saving product. Please try again.');
    }
  };

  const handleLogout = async () => {
    try {
      await adminAuthService.logout();
      onLogout();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div className="header-content">
          <h1>POS Admin Dashboard</h1>
          <div className="header-user">
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </div>
        </div>
      </header>

      <main className="admin-main">
        {showForm && (
          <ProductForm
            product={editingProduct}
            categories={categories}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingProduct(null);
            }}
          />
        )}

        {!showForm && (
          <div className="products-section">
            <div className="section-header">
              <div>
                <h2>Products Management</h2>
                <p className="section-subtitle">
                  {categories.length === 0
                    ? 'No categories yet. Add one before creating products.'
                    : `${categories.length} categories available.`}
                </p>
              </div>

              <div className="section-actions">
                <button onClick={handleAddCategoryToggle} className="btn-secondary">
                  {showCategoryForm ? 'Cancel Category' : '+ Add Category'}
                </button>
                <button onClick={handleAddProduct} className="btn-primary" disabled={categories.length === 0}>
                  + Add Product
                </button>
              </div>
            </div>

            {showCategoryForm && (
              <div className="category-form-card">
                <form onSubmit={handleAddCategory} className="category-form">
                  <div className="form-group">
                    <label htmlFor="category-name">Category Name *</label>
                    <input
                      id="category-name"
                      type="text"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      placeholder="Enter category name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="category-description">Description</label>
                    <textarea
                      id="category-description"
                      value={newCategoryDescription}
                      onChange={(e) => setNewCategoryDescription(e.target.value)}
                      placeholder="Optional category description"
                      rows="3"
                    />
                  </div>
                  {categoryError && <span className="error">{categoryError}</span>}
                  <button type="submit" disabled={categoryLoading} className="btn-primary">
                    {categoryLoading ? 'Saving...' : 'Save Category'}
                  </button>
                </form>
              </div>
            )}

            <div className="search-bar">
              <input
                type="text"
                placeholder="Search products by name or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {loading ? (
              <div className="loading">Loading products...</div>
            ) : filteredProducts.length === 0 ? (
              <div className="no-products">
                <p>No products found. {!searchTerm && 'Click "Add Product" to create one.'}</p>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map(product => (
                  <div key={product.id} className="product-card">
                    {product.image && (
                      <div className="product-image">
                        <img
                          src={`http://127.0.0.1:8000/storage/${product.image}`}
                          alt={product.name}
                        />
                      </div>
                    )}
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <p className="sku">SKU: {product.sku}</p>
                      <p className="description">{product.description}</p>
                      
                      <div className="product-details">
                        <div className="detail">
                          <span className="label">Price:</span>
                          <span className="value">₱{parseFloat(product.price).toFixed(2)}</span>
                        </div>
                        <div className="detail">
                          <span className="label">Stock:</span>
                          <span className={`value ${product.quantity < product.min_stock_level ? 'low-stock' : ''}`}>
                            {product.quantity}
                          </span>
                        </div>
                      </div>

                      <div className="product-actions">
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="btn-edit"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="btn-delete"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
