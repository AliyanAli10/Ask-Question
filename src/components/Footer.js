import React from 'react';
import './Footer.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-column">
          <h4>Quick Links</h4>
          <div className="footer-links">
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/privacy">Privacy</a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Follow Us</h4>
          <div className="footer-social">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://Youtube.com" target="_blank" rel="noreferrer">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Newsletter</h4>
          <div className="footer-newsletter">
            <form>
              <input type="email" placeholder="Your email" required />
              <button type="submit">submit</button>
            </form>
          </div>
          <div className="footer-copyright">
            <p>&copy; {new Date().getFullYear()} Made by Aliyan Ali. All rights reserved.</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
