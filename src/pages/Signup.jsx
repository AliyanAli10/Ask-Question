import React, { useState } from 'react';
import { FaGoogle, FaGithub, FaFacebook } from 'react-icons/fa';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Signup data:', formData);
    // Add signup logic here
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <div className="social-buttons">
          <button className="social-btn google-btn">
            <FaGoogle className="icon" />
            <span>Sign up with Google</span>
          </button>
          <button className="social-btn github-btn">
            <FaGithub className="icon" />
            <span>Sign up with GitHub</span>
          </button>
          <button className="social-btn facebook-btn">
            <FaFacebook className="icon" />
            <span>Sign up with Facebook</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="signup-form">
          <label>Email</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            required
            pattern="^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$"
            title="Must contain 8+ characters, at least 1 letter and 1 number"
            value={formData.password}
            onChange={handleChange}
          />

          <small>
            Must contain 8+ characters, including at least 1 letter and 1 number.
          </small>

          <div className="checkbox-container">
            <input type="checkbox" id="optin" />
            <label htmlFor="optin">
              Opt-in to receive occasional updates, research invites, and announcements.
            </label>
          </div>

          <button type="submit" className="signup-btn">Sign up</button>
        </form>

        <p className="login-link">
          Already have an account? <a href="/login">Log in</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
