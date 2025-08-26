import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [page, setPage] = useState('login');
  const [name, setName] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      fetch('http://localhost:5000/api/auth/dashboard', {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => res.ok ? res.json() : Promise.reject())
        .then(data => {
          setName(data.name);
          setPage('dashboard');
        })
        .catch(() => {
          setToken('');
          localStorage.removeItem('token');
        });
    }
  }, [token]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async e => {
    e.preventDefault();
    setError('');
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setPage('login');
    } else {
      const data = await res.json();
      setError(data.message || 'Registration failed');
    }
  };

  const handleLogin = async e => {
    e.preventDefault();
    setError('');
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: form.email, password: form.password }),
    });
    if (res.ok) {
      const data = await res.json();
      setToken(data.token);
      localStorage.setItem('token', data.token);
      setName(data.name);
      setPage('dashboard');
    } else {
      const data = await res.json();
      setError(data.message || 'Login failed');
    }
  };

  const handleLogout = () => {
    setToken('');
    setName('');
    localStorage.removeItem('token');
    setPage('login');
  };

  return (
    <div className="container">
      {page === 'login' && (
        <form onSubmit={handleLogin} className="form">
          <h2>Login</h2>
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <button type="submit">Login</button>
          <p>Don't have an account? <span className="link" onClick={() => setPage('register')}>Register</span></p>
          {error && <div className="error">{error}</div>}
        </form>
      )}
      {page === 'register' && (
        <form onSubmit={handleRegister} className="form">
          <h2>Register</h2>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <button type="submit">Register</button>
          <p>Already have an account? <span className="link" onClick={() => setPage('login')}>Login</span></p>
          {error && <div className="error">{error}</div>}
        </form>
      )}
      {page === 'dashboard' && (
        <div className="dashboard">
          <h2>Welcome, {name}!</h2>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default App;
