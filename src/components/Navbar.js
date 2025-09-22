import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import './Navbar.css';
import logo from '../components/askquery-logo.png'; 
import ProfileMenu from './ProfileMenu'; 
import profilePic from "../components/profile.jpeg";  

const Navbar = () => {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <>
      <nav className="navbar primary-nav">


        <Link to="/" className="logo-link">
          <img src={logo} alt="AskQuery Logo" className="navbar-logo" />
        </Link>

        <div className="navbar-left">
          <Link to="/ask">Ask a Question</Link>
          <Link to="/allsubject">All Subjects</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

   
        <div className="navbar-center">
          <div className="search-box">
            <input type="text" placeholder="Search..." />
            <button aria-label="search">
              <FaSearch />
            </button>
          </div>
        </div>


        <div className="navbar-right">
          <Link to="/login" className="btn login-btn">
            Login
          </Link>

          <div
            className="profile-section"
            onClick={() => setShowProfile(!showProfile)}
          >
            <img
              src={profilePic}
              alt="Profile"
              className="profile-pic"
            />
            {showProfile && <ProfileMenu />}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
