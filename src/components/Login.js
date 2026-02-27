import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/App.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const storedEmail = localStorage.getItem('userEmail');
    const storedPassword = localStorage.getItem('userPassword');
    
    if (email === storedEmail && password === storedPassword) {
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/milk');
    } else {
      alert('Invalid login! Please try again.');
    }
  };

  return (
    <div>
      <header>
        <h1 className="shop-name">🥛 NAGESHWARRAO DIARY FORM</h1>
      </header>
      <div className="login-box">
        <h2>🔑 Login</h2>
        <form onSubmit={handleLogin}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
          <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
        </form>
        <div className="admin-access-hint">
          <p>🏪 <strong>Dairy Farm Owner?</strong> Access admin dashboard <Link to="/admin">here</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Login;
