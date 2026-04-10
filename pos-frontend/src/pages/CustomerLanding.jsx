import React, { useState, useEffect } from 'react';
import ProductList from '../components/ProductList';
import Cart from '../components/Cart';
import PaymentModal from '../components/PaymentModal';
import ReceiptModal from '../components/ReceiptModal';
import axios from 'axios';
import './CustomerLanding.css';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
});

export default function CustomerLanding({ customer, onLogout }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [currentSale, setCurrentSale] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ensure authorization token is set from localStorage on mount
    const token = localStorage.getItem('authToken');
    if (token) {
      API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    
    fetchProducts();
    fetchCategories();
  }, []);

  const filterProducts = () => {
    let filtered = products;

    if (selectedCategory) {
      filtered = filtered.filter(p => p.category_id === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  useEffect(() => {
    filterProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, selectedCategory, searchTerm]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await API.get('/products', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
        },
      });
      console.log('Products fetched:', response.data);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await API.get('/categories', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
        },
      });
      console.log('Categories fetched:', response.data);
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, {
        ...product,
        quantity: 1,
        discount: 0
      }]);
    }
  };

  const updateCartItem = (id, updates) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const calculateTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => {
      return sum + (item.price * item.quantity) - item.discount;
    }, 0);

    const tax = subtotal * 0.12;
    const total = subtotal + tax;

    return { subtotal, tax, total };
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Please add items to cart');
      return;
    }
    setShowPaymentModal(true);
  };

  const processPayment = async (paymentData) => {
    try {
      const saleData = {
        customer_id: customer?.id || null,
        items: cartItems.map(item => ({
          id: item.id,
          quantity: item.quantity,
          discount: item.discount
        })),
        payment_method: paymentData.method,
        payment_details: paymentData.details
      };

      const response = await API.post('/pos/sale', saleData, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
        },
      });
      const result = response.data;
      setCurrentSale(result);
      setShowPaymentModal(false);
      setShowReceiptModal(true);
      clearCart();
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment processing failed.');
    }
  };

  const { subtotal, tax, total } = calculateTotals();

  return (
    <div className="customer-landing">
      <header className="landing-header">
        <div className="header-content">
          <h1>🛍️ Welcome to Our Store</h1>
          <div className="user-info">
            <span className="customer-name">{customer?.name || customer?.email}</span>
            <button className="btn-logout" onClick={onLogout}>Logout</button>
          </div>
        </div>
      </header>

      <div className="landing-container">
        <div className="main-section">
          {/* Search Bar */}
          <div className="search-section">
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Category Filter */}
          <div className="category-filter">
            <button
              className={`category-btn ${selectedCategory === null ? 'active' : ''}`}
              onClick={() => setSelectedCategory(null)}
            >
              All Products
            </button>
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Products Display */}
          <div className="products-section">
            {loading ? (
              <div className="loading">Loading products...</div>
            ) : filteredProducts.length === 0 ? (
              <div className="no-products">
                <p>No products available</p>
              </div>
            ) : (
              <ProductList
                products={filteredProducts}
                onAddToCart={addToCart}
              />
            )}
          </div>
        </div>

        {/* Cart Sidebar */}
        <div className="cart-section">
          <Cart
            items={cartItems}
            subtotal={subtotal}
            tax={tax}
            total={total}
            onUpdateItem={updateCartItem}
            onRemoveItem={removeFromCart}
            onCheckout={handleCheckout}
            onClear={clearCart}
          />
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <PaymentModal
          total={total}
          onPayment={processPayment}
          onClose={() => setShowPaymentModal(false)}
        />
      )}

      {/* Receipt Modal */}
      {showReceiptModal && currentSale && (
        <ReceiptModal
          sale={currentSale}
          onClose={() => setShowReceiptModal(false)}
        />
      )}
    </div>
  );
}
