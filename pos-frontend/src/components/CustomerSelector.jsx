import React from 'react';

function CustomerSelector({ customers, selectedCustomer, onCustomerSelect }) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [showDropdown, setShowDropdown] = React.useState(false);

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (customer.company_name && customer.company_name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleCustomerSelect = (customer) => {
    onCustomerSelect(customer);
    setShowDropdown(false);
    setSearchTerm('');
  };

  return (
    <div className="customer-selector">
      <h3>👤 Customer</h3>
      <div className="customer-input-container">
        <input
          type="text"
          placeholder="Search customers..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          className="customer-search-input"
        />

        {showDropdown && (
          <div className="customer-dropdown">
            <div
              className="customer-option walk-in"
              onClick={() => handleCustomerSelect(null)}
            >
              🚶 Walk-in Customer
            </div>
            {filteredCustomers.map(customer => (
              <div
                key={customer.id}
                className="customer-option"
                onClick={() => handleCustomerSelect(customer)}
              >
                <div className="customer-name">
                  {customer.name}
                  {customer.company_name && (
                    <span className="company-name">({customer.company_name})</span>
                  )}
                </div>
                <div className="customer-type">
                  {customer.customer_type === 'business' ? '🏢 Business' : '🛒 Retail'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedCustomer && (
        <div className="selected-customer-info">
          <h4>Selected Customer:</h4>
          <p><strong>{selectedCustomer.name}</strong></p>
          {selectedCustomer.company_name && <p>{selectedCustomer.company_name}</p>}
          <p>Type: {selectedCustomer.customer_type}</p>
          {selectedCustomer.customer_type === 'business' && (
            <div className="business-info">
              <p>Credit Limit: ₱{selectedCustomer.credit_limit}</p>
              <p>Current Balance: ₱{selectedCustomer.current_balance}</p>
            </div>
          )}
          {selectedCustomer.customer_type === 'retail' && (
            <p>Loyalty Points: {selectedCustomer.loyalty_points}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default CustomerSelector;