import { createContext, useState, useEffect } from 'react';
import { loginApi, getCurrentUserApi } from '../services/api';
import toast from 'react-hot-toast';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(() => localStorage.getItem('accessToken'));
  const [isAuthenticated, setIsAuthenticated] = useState(!!accessToken);
  const [authError, setAuthError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [authenticatedUser, setAuthenticatedUser] = useState(null);

  useEffect(() => {
    if (accessToken) {
      localStorage.setItem('accessToken', accessToken);
      setIsAuthenticated(true);
      const fetchCurrentUser = async () => {
        try {
          const data = await getCurrentUserApi(accessToken);
          setAuthenticatedUser(data);
        } catch (err) {
          if (err.status === 401) {
            logout();
          }
        }
      }
      fetchCurrentUser();
    } else {
      localStorage.removeItem('accessToken');
      setIsAuthenticated(false);
    }
  }, [accessToken]);

  const login = async (username, password) => {
    setLoading(true);
    setAuthError(null);
    
    const loadingToast = toast.loading('Logging in...', {
      position: 'bottom-center',
    });
    
    try {
      const data = await loginApi(username, password);
      console.log(data);
      setAccessToken(data.access_token);
      setAuthError(null);
      const currentUser = await getCurrentUserApi(data.access_token);
      console.log(currentUser);
      setAuthenticatedUser(currentUser);
      
      toast.dismiss(loadingToast);
      toast.success(`Welcome back, ${currentUser.username}!`, {
        duration: 3000,
        position: 'bottom-center',
      });
      return true;
    } catch (err) {
      const message = err.response?.data?.detail || 'Login failed';
      setAuthError(message);
      setAccessToken(null);
      
      toast.dismiss(loadingToast);
      toast.error(message, {
        duration: 4000,
        position: 'bottom-center',
      });
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    const username = authenticatedUser?.username || 'User';
    deactivateAccount();
    
    toast.success(`${username}! logged out successfully.`, {
      duration: 3000,
      position: 'bottom-center',
    });
  };

  const deactivateAccount = () => {
    setAccessToken(null);
    setAuthenticatedUser(null);
  };

  return (
    <AuthContext.Provider value={{ accessToken, isAuthenticated, login, logout, authError, loading, authenticatedUser, deactivateAccount }}>
      {children}
    </AuthContext.Provider>
  );
};
