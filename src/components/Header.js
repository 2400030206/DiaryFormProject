import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('isLoggedIn');
      sessionStorage.removeItem('adminAuth');
      window.location.href = '/';
    }
  };

  return (
    <header>
      <h1>🥛 Nageshwarrao Dairy Farm</h1>
      <nav>
        <Link to="/milk">Milk</Link>
        <Link to="/ghee">Ghee & Cream</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/subscriptions">My Subscriptions</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/profile">Profile</Link>
        <button onClick={handleLogout} className="btn-logout-nav">Logout</button>
      </nav>
    </header>
  );
}

export default Header;
