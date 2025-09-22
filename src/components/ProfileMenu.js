import React from "react";
import { Link } from "react-router-dom";
import "./ProfileMenu.css"; 
import profilePic from "../components/profile.jpeg";  

const ProfileMenu = () => {
  return (
    <div className="profile-menu">
      <div className="profile-header">
        <img
          src={profilePic}   
          alt="User"
          className="profile-avatar"
        />
        <div>
          <h4>Aliyan ali</h4>
          <p>@aliyanali1</p>
        </div>
      </div>

      <hr />

      <ul>
        <li><Link to="/profile">👤 My Profile</Link></li>
        <li><Link to="/settings">⚙️ Settings</Link></li>
        <li><Link to="/notifications">🔔 Notifications</Link></li>
        <li><button className="logout-btn">🚪 Logout</button></li>
      </ul>
    </div>
  );
};

export default ProfileMenu;
