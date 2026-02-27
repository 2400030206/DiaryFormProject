import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import Milk from './components/Milk';
import Ghee from './components/Ghee';
import Cart from './components/Cart';
import Profile from './components/Profile';
import MySubscriptions from './components/MySubscriptions';
import OrderHistory from './components/OrderHistory';
import AdminDashboard from './components/AdminDashboard';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/milk" element={<Milk />} />
          <Route path="/ghee" element={<Ghee />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/subscriptions" element={<MySubscriptions />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
