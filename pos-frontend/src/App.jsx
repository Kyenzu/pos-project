import React, { useState } from 'react';
import AdminDashboard from './pages/AdminDashboard';
import CustomerAuth from './pages/CustomerAuth';
import CustomerLanding from './pages/CustomerLanding';
import './App.css';

function App() {
  const [currentMode, setCurrentMode] = useState('login');
  const [adminUser, setAdminUser] = useState(null);
  const [customerUser, setCustomerUser] = useState(null);

  const handleLogout = () => {
    setAdminUser(null);
    setCustomerUser(null);
    setCurrentMode('login');
  };

  const handleAuthSuccess = (result) => {
    const role = result.role || result.user?.role || 'customer';
    const user = result.user || result.customer || result;

    if (role === 'admin') {
      setAdminUser(user);
      setCurrentMode('admin');
    } else {
      setCustomerUser(user);
      setCurrentMode('pos');
    }
  };

  if (currentMode === 'admin' && adminUser) {
    return <AdminDashboard user={adminUser} onLogout={handleLogout} />;
  }

  if (currentMode === 'pos' && customerUser) {
    return <CustomerLanding customer={customerUser} onLogout={handleLogout} />;
  }

  return <CustomerAuth onLoginSuccess={handleAuthSuccess} />;
}

export default App;