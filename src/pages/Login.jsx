import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginStart, loginSuccess, loginFailure } from '../features/auth/authSlice';
import '../styles/Login.css';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginStart());

    try {
      // Simulate API call
      // In production, replace with actual API call
      const mockResponse = {
        id: 1,
        name: 'Test User',
        email: formData.email,
        role: formData.email.includes('admin') ? 'admin' : 'user'
      };

      dispatch(loginSuccess(mockResponse));
      navigate(mockResponse.role === 'admin' ? '/admin' : '/dashboard');
    } catch (error) {
      dispatch(loginFailure(error.message));
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">Welcome Back!</h1>
          <p className="login-subtitle">Log in to your Road Hazard Reporter account</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <div className="form-floating">
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <label htmlFor="email">Email address</label>
            </div>
            <i className="bi bi-envelope form-icon"></i>
          </div>
          
          <div className="form-group">
            <div className="form-floating">
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <label htmlFor="password">Password</label>
            </div>
            <i className="bi bi-lock form-icon"></i>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="form-check">
              <input type="checkbox" className="form-check-input" id="remember" />
              <label className="form-check-label" htmlFor="remember">Remember me</label>
            </div>
            <Link to="/forgot-password" className="text-primary text-decoration-none">
              Forgot Password?
            </Link>
          </div>

          <button type="submit" className="login-button">
            <span>Log In</span>
          </button>

          <div className="divider">
            <span>or continue with</span>
          </div>

          <div className="social-login">
            <button type="button" className="social-button">
              <i className="bi bi-google"></i>
            </button>
            <button type="button" className="social-button">
              <i className="bi bi-facebook"></i>
            </button>
            <button type="button" className="social-button">
              <i className="bi bi-twitter"></i>
            </button>
          </div>

          <p className="text-center mt-4">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary text-decoration-none">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;