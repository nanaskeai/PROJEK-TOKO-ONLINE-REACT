import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthForm from './AuthForm'; 
import profileImage from '../assets/image/profile.jpg';

// Definisikan tipe untuk user
interface User {
  email: string;
  name: string;
  profilePicture: string;
}

const ProfilePage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);

 
  const handleLogin = (userData: { email: string }) => {
    // Di sini  mengambil nama dan foto profil dari API
    
    const loggedInUser = {
      email: userData.email,
      name: 'Diah Anggreni', // Contoh nama
     profilePicture: profileImage,
    };
    setUser(loggedInUser);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2 className="profile-title">User Profile</h2>
      </div>

      {!isLoggedIn || !user ? (
        <AuthForm onLogin={handleLogin} />
      ) : (
        <div className="profile-content">
          <div className="profile-info-card">
            <img 
              src={user.profilePicture} 
              alt="Profile" 
              className="profile-picture" 
            />
            <div className="user-details">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
          </div>
          
          <div className="profile-menu">
            <h4 className="menu-heading">My Account</h4>
            <Link to="/orders" className="menu-item">
              My Orders
            </Link>
            <Link to="/payment" className="menu-item">
              Payment Settings
            </Link>
            <Link to="/address" className="menu-item">
              My Addresses
            </Link>
          </div>

          <div className="profile-menu">
            <h4 className="menu-heading">Help & Information</h4>
            <Link to="/help" className="menu-item">
              Help Center
            </Link>
            <Link to="/terms" className="menu-item">
              Terms & Conditions
            </Link>
          </div>

          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;