import React, { useState, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Link } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext.jsx';
import { Toaster } from 'react-hot-toast';
import './App.css';
import MyButton from './components/sample';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';
import Dashboard from './pages/dashboard.jsx';
import HomePage from './pages/home_page.jsx';
import Credentials from './pages/credentials.jsx';

function App() {
  const staticText = 'This is static text';
  const [inputValue, setInputValue] = useState('Button');
  const handleChange = (e) => {
    setInputValue(e.target.value); // Update state with new value
  };
  return (
     <div className="App">
      <AuthProvider>
        <Router>
          <header className="App-header">
            <Navbar />
          </header>
          <div>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/register" element={<RegisterForm action={'Register'} user_id={null} user={null} isDisable={false}/>} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/credentials" element={<Credentials />} />
            </Routes>
          </div>
          <Toaster 
            position="bottom-center"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#363636',
                color: '#fff',
                borderRadius: '10px',
                fontSize: '14px',
              },
              success: {
                style: {
                  background: '#10b981',
                },
              },
              error: {
                style: {
                  background: '#ef4444',
                },
              },
            }}
          />
        </Router>
      </AuthProvider>
    </div>
  );
}

function Navbar() {
  const { logout, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">Home</Link>
        {!isAuthenticated && (
          <Link to="/register">Register</Link>
        )}
        {!isAuthenticated && (
          <Link to="/login">Login</Link>
        )}
        {isAuthenticated && (
          <Link to="/dashboard">Dashboard</Link>
        )}
        {isAuthenticated && (
          <Link to="/credentials">Credentials</Link>
        )}
      </div>
      {isAuthenticated && (
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      )}
    </nav>
  );
}

export default App;
