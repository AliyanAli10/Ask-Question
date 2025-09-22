// src/components/Sidebar.jsx
import React from 'react';
import '../pages/styles/Sidebar.css';
import { FaHome, FaQuestion, FaRobot, FaTags, FaBookmark, FaTrophy, FaComments, FaFileAlt, FaUsers, FaBuilding } from 'react-icons/fa';

function Sidebar() {
  return (
    <div className="sidebar">
      <ul>
        <li><FaHome /> Home</li>
        <li><FaQuestion /> Questions</li>
        <li><FaRobot /> AI Assist</li>
        <li><FaTags /> Tags</li>
        <li><FaBookmark /> Saves</li>
        <li><FaTrophy /> Challenges</li>
        <li><FaComments /> Chat</li>
        <li><FaFileAlt /> Articles</li>
        <li><FaUsers /> Users</li>
        <li><FaBuilding /> Companies</li>
      </ul>
    </div>
  );
}

export default Sidebar;
