import './home_page.css';
import { FcLock } from "react-icons/fc";

export default function HomePage() {
    return (
      <div className="home-page">
        <div className="welcome-container">
          <h1 className="welcome-title">Welcome to User Management System</h1>
          <p className="welcome-subtitle">Manage your users efficiently and securely</p>
          <div className="welcome-features">
            <div className="feature">
              <span className="feature-icon">👥</span>
              <span>User Registration & Login</span>
            </div>
            <div className="feature">
              <span className="feature-icon">📊</span>
              <span>Dashboard Management</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🔍</span>
              <span>Sort & Filter Users</span>
            </div>
            <div className="feature">
              <span className="feature-icon">⚙️</span>
              <span>User Profile Management</span>
            </div>
            <div className="feature">
              <span className="feature-icon"><FcLock /></span>
              <span>Secure Credential Management</span>
            </div>
          </div>
        </div>
      </div>
    );
  }