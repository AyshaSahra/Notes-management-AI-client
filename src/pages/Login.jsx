import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const result = await login(formData.email, formData.password);

      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoCredentials = (role) => {
    if (role === 'student') {
      setFormData({
        email: 'john.doe@student.edu',
        password: 'password123',
      });
    } else {
      setFormData({
        email: 'admin@college.edu',
        password: 'password123',
      });
    }
    setError('');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <div className="login-illustration">
            <h2>Welcome to StudyShare! 📚</h2>
            <p>Access thousands of study materials shared by students like you</p>
            <div className="illustration-stats">
              <div className="illustration-stat">
                <span className="stat-icon">📖</span>
                <span className="stat-text">1000+ Resources</span>
              </div>
              <div className="illustration-stat">
                <span className="stat-icon">👥</span>
                <span className="stat-text">500+ Students</span>
              </div>
              <div className="illustration-stat">
                <span className="stat-icon">⭐</span>
                <span className="stat-text">Quality Content</span>
              </div>
            </div>
          </div>
        </div>

        <div className="login-right">
          <div className="login-form-container">
            <div className="login-header">
              <h1>Login</h1>
              <p>Sign in to your account to continue</p>
            </div>

            <div className="demo-credentials">
              <p className="demo-label">Try demo accounts:</p>
              <div className="demo-buttons">
                <button
                  type="button"
                  className="demo-btn"
                  onClick={() => fillDemoCredentials('student')}
                >
                  👨‍🎓 Student Demo
                </button>
                <button
                  type="button"
                  className="demo-btn"
                  onClick={() => fillDemoCredentials('admin')}
                >
                  👨‍💼 Admin Demo
                </button>
              </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-password">
                  Forgot Password?
                </a>
              </div>

              <button type="submit" className="btn-login-submit" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <div className="login-footer">
              <p>
                Don't have an account?{' '}
                <Link to="/register" className="register-link">
                  Register here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
