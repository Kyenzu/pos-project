import React, { useState } from 'react';

function ServicePanel({ services, onAddToCart }) {
  const [selectedService, setSelectedService] = useState(null);
  const [serviceOptions, setServiceOptions] = useState({});
  const [quantity, setQuantity] = useState(1);

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setServiceOptions({});
    setQuantity(1);
  };

  const handleOptionChange = (optionKey, value) => {
    setServiceOptions(prev => ({
      ...prev,
      [optionKey]: value
    }));
  };

  const handleAddService = () => {
    if (!selectedService) return;

    const serviceWithOptions = {
      ...selectedService,
      options: serviceOptions,
      quantity: quantity
    };

    onAddToCart(serviceWithOptions);
    setSelectedService(null);
    setServiceOptions({});
    setQuantity(1);
  };

  const calculatePrice = () => {
    if (!selectedService) return 0;

    let price = selectedService.base_price;

    // Apply option-based pricing adjustments
    if (serviceOptions.color === 'color' && selectedService.service_type === 'photocopy') {
      price = selectedService.base_price * 2.5; // Color copies are more expensive
    }

    if (serviceOptions.size === 'long' && selectedService.service_type === 'binding') {
      price += 10; // Long binding costs more
    }

    return price * quantity;
  };

  return (
    <div className="service-panel">
      <div className="services-grid">
        {services.map(service => (
          <div
            key={service.id}
            className={`service-card ${selectedService?.id === service.id ? 'selected' : ''}`}
            onClick={() => handleServiceSelect(service)}
          >
            <div className="service-icon">
              {service.service_type === 'photocopy' && '📄'}
              {service.service_type === 'binding' && '📚'}
              {service.service_type === 'lamination' && '🔆'}
            </div>
            <h3>{service.name}</h3>
            <p className="service-description">{service.description}</p>
            <div className="service-price">
              ₱{service.base_price} per {service.unit}
            </div>
          </div>
        ))}
      </div>

      {selectedService && (
        <div className="service-configurator">
          <h3>Configure {selectedService.name}</h3>

          <div className="service-options">
            {selectedService.options && Object.entries(selectedService.options).map(([key, values]) => (
              <div key={key} className="option-group">
                <label>{key.replace('_', ' ').toUpperCase()}:</label>
                <select
                  value={serviceOptions[key] || ''}
                  onChange={(e) => handleOptionChange(key, e.target.value)}
                >
                  <option value="">Select {key}</option>
                  {values.map(value => (
                    <option key={value} value={value}>{value}</option>
                  ))}
                </select>
              </div>
            ))}

            <div className="option-group">
              <label>Quantity:</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              />
            </div>
          </div>

          <div className="service-total">
            <h4>Total: ₱{calculatePrice().toFixed(2)}</h4>
            <button onClick={handleAddService} className="btn-add-service">
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ServicePanel;