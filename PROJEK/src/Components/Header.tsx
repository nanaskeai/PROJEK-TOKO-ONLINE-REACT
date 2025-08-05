import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import { useCart } from 'react-use-cart';

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { totalItems } = useCart(); // Menampilkan jumlah item

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <header className="header">
      <div className="header-container">
        {/* Mobile menu toggle */}
        <button className="menu-toggle" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Logo */}
        <Link to="/" className="logo">Plants Avenue</Link>

        {/* Nav menu */}
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>

          {/* Categories dropdown */}
          <div className="dropdown" onClick={toggleDropdown}>
            <span className="dropdown-toggle">Categories ▾</span>
            <div className={`dropdown-menu ${dropdownOpen ? 'show' : ''}`}>
              <Link to="/category/indoor">Indoor Plants</Link>
              <Link to="/category/outdoor">Outdoor Plants</Link>
              <Link to="/category/succulents">Succulents</Link>
              <Link to="/category/airpurifiers">Air Purifying</Link>
            </div>
          </div>

          <Link to="/sale" onClick={() => setMenuOpen(false)}>Sale</Link>
          <Link to="/favorite" onClick={() => setMenuOpen(false)}>Favorite</Link>
        </nav>

        {/* Icons */}
        <div className="icons">
          <FaSearch className="icon" />

          <Link to="/cart" className="cart-icon">
            <FaShoppingCart />
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </Link>

        <Link to="/profile">
  <FaUser />
</Link>

        </div>
      </div>
    </header>
  );
};

export default Header;
