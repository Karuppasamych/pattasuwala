import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import './Navbar.css';

const Navbar = ({ isLoggedIn, user, handleLogout, cart, setShowCart }) => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">🎆</span>
          <span className="logo-text">PattasuWala</span>
        </div>
      </div>
      
      <div className="header-right">
        <nav className="nav-menu">
          <Link to="/">Home</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          {isLoggedIn ? (
            <Link to="/" onClick={handleLogout}>Logout ({user.role})</Link>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </nav>
        <div className="cart" onClick={() => setShowCart(true)}>
          <FaShoppingCart className="cart-icon" /> 
          <div className='shopping-cart-count'>{cart.length}</div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;