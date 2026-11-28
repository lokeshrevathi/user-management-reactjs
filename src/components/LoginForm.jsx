import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import { AxiosError } from 'axios';
import { toast } from 'react-hot-toast';

const LoginForm = () => {
  const { login, loading, authError, isAuthenticated } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const success = await login(username, password);
      if (success) {
        navigate('/dashboard');
      } else {
        toast.error('Invalid username or password or rate limit exceeded', {
          duration: 3000,
          position: 'bottom-center',
        });
      }
    } catch (err) {
      console.log(err);
      if (err instanceof AxiosError) {
        if (err.code === 429) {
          toast.error(err.response.data.message, {
            duration: 3000,
            position: 'bottom-center',
          });
        }
      } else {
        if (err.code === 429) {
          toast.error(err.response.data.message, {
            duration: 3000,
            position: 'bottom-center',
          });
        } else {
          toast.error(err.message, {
            duration: 3000,
            position: 'bottom-center',
          });
        }
      }
    }
  };

  return (
    <div className="form-container">
        <form onSubmit={handleSubmit}>
        <h2>Login</h2>

        <label htmlFor="username">Username</label>
        <input
            id="username"
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
        />

        <label htmlFor="password">Password</label>
        <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
        />

        <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
        </button>

        {authError && <p>{authError}</p>}
        </form>
    </div>
  );
};

export default LoginForm;
