import React from 'react';
import './Login.css';

const Login = () => {
  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h2>Hi, Welcome back!</h2>
        <form>
          <input
            type="text"
            placeholder="Username or Email Address"
            required
          />
          <input
            type="password"
            placeholder="Password"
            required
          />

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Keep me signed in
            </label>
            <a href="/forgot-password">Forgot Password?</a>
          </div>

          <button type="submit">Sign In</button>
        </form>

        <p className="register-link">
          Don't have an account? <a href="/signup">Register Now</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
