import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerApi, updateUserApi } from '../services/api';
import { AuthContext } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';
import './RegisterForm.css';

export default function RegisterForm({action, userId, user, isDisable, title}) {
  const { logout, deactivateAccount } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isShort, setIsShort] = useState(false);
  const [waitForClick, setWaitForClick] = useState(true)
  const navigate = useNavigate();

  useEffect(() => {
    if (action === 'Update' && user) {
        setUsername(user.username);
        setName(user.name);
        setEmail(user.email_id);
        setDateOfBirth(user.date_of_birth);
        setIsShort(true)
    }
  }, [action, user]);

  const formStyle = {
    height: isShort ? (isDisable ? '52vh' : '55vh') : '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f2f5'
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    if (!waitForClick) return;
    const timeoutId = setTimeout( async () => {
      try {
        if (action === 'Register') {
            await registerApi(username, email, password, name, dateOfBirth);
            navigate('/login');
            toast.success(`${username}! registered successfully.`, {
              duration: 3000,
              position: 'bottom-center',
            });
        } else {
          await updateUserApi(userId, username, email, name, dateOfBirth, localStorage.getItem('accessToken'))
          toast.success(`${username}! updated successfully.`, {
            duration: 3000,
            position: 'bottom-center',
          });
        }
      } catch (err) {
        setError(err.response?.data?.detail || 'Process failed');
        if (err.status === 401 || err.status === 403) {
          deactivateAccount()
          navigate('/login')
          toast.error('Session expired. Please login again.', {
            duration: 3000,
            position: 'bottom-center',
          });
        }
        if (err.status === 400) {
          toast.error('Process failed', {
            duration: 3000,
            position: 'bottom-center',
          });
        }
      } finally {
        setLoading(false);
      }
    }, 2000);

  };

  return (
    <div style={formStyle} className="form-container">
        <form onSubmit={handleSubmit}>
        <h2>{title || action}</h2>
        
        <label htmlFor="username">Username</label>
        <input
            id="username"
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isDisable}
            required
        />
        
        <label htmlFor="email">Email</label>
        <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isDisable}
            required
        />
        
        {action === 'Register' && (
          <>
            <label htmlFor="password">Password</label>
            <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
          </>
        )}
        
        <label htmlFor="name">Full Name</label>
        <input
            id="name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isDisable}
            required
        />
        
        <label htmlFor="dateOfBirth">Date of Birth</label>
        <input
            id="dateOfBirth"
            type="date"
            placeholder="Select your date of birth"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            disabled={isDisable}
            required
        />
        
        {!isDisable && <button type="submit" disabled={loading}>
            {loading ? `${action}ing...` : action}
        </button>}
        {error && <p>{error}</p>}
        </form>
    </div>
  );

}