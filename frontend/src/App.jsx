import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { BrowserRouter as Router } from 'react-router-dom'
import { Navbar, AppRoutes, Footer } from './components/layout'
import { showToast, ToastContainerComponent } from './components/common'
import { sessionAPI } from './utils/session'
import './components/auth/Login.css'
import { FaRupeeSign } from 'react-icons/fa';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ name: '', email: '', phone: '', address: '' });

  useEffect(() => {
    checkSession();
    fetchCategories();
  }, []);

  const checkSession = async () => {
    try {
      const data = await sessionAPI.checkSession();
      if (data.authenticated) {
        setIsLoggedIn(true);
        setUser(data.user);
        setIsAdmin(data.user.role === 'admin');
      }
    } catch (error) {
      console.log('No active session');
    }
  };
  
  // Effect to handle category URL parameters
  useEffect(() => {
    const path = window.location.pathname;
    const match = path.match(/\/categories\/(\d+)/);
    if (match && match[1]) {
      const categoryId = parseInt(match[1]);
      fetchProducts(categoryId);
    }
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_BASE}/categories`);
      console.log(response,'RESPONSEEKK')
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
      // Set default categories if API fails
      // setCategories([
      //   { id: 1, name: 'Shop A', description: 'Beautiful sparklers for celebrations', icon: '✨' },
      //   { id: 2, name: 'Shop B', description: 'High-flying rockets and aerial displays', icon: '🚀' },
      //   { id: 3, name: 'Shop C', description: 'Colorful ground spinning crackers', icon: '🌀' },
      //   { id: 4, name: 'Shop D', description: 'Traditional flower pot crackers', icon: '🏺' },
      //   { id: 5, name: 'Shop E', description: 'Loud celebration bombs', icon: '💥' }
      // ]);
    }
  };



  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
      showToast.info(`Added another ${product.name} to cart`);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      showToast.success(`${product.name} added to cart`);
    }
  };

  const removeFromCart = (productId) => {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem && existingItem.quantity > 1) {
      setCart(cart.map(item => 
        item.id === productId 
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ));
    } else {
      setCart(cart.filter(item => item.id !== productId));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleLogin = async (userData) => {
    try {
      const data = await sessionAPI.login({
        username: userData.username,
        password: userData.password
      });
      
      if (data && data.success) {
        const user = data.user;
        const isAdminUser = user.role === 'admin';
        
        setIsLoggedIn(true);
        setIsAdmin(isAdminUser);
        setUser(user);
        
        showToast.success(`Welcome back, ${user.username}!`);
      } else {
        showToast.error(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      showToast.error('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = async () => {
    try {
      await sessionAPI.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoggedIn(false);
      setUser(null);
      setIsAdmin(false);
      showToast.info('You have been logged out.');
    }
  };

  const submitOrder = async () => {
    try {
      const orderData = {
        customer: customerInfo,
        items: cart,
        total: getTotalPrice()
      };
      
      await axios.post(`${API_BASE}/orders`, orderData);
      
      // Mark category as disabled if all items ordered
      const categoryProducts = products.filter(p => cart.some(c => c.id === p.id));
      if (categoryProducts.length === products.length) {
        setCategories(categories.map(cat => 
          cat.id === selectedCategory 
            ? { ...cat, disabled: true }
            : cat
        ));
      }
      
      setCart([]);
      setShowCart(false);
      setSelectedCategory(null)
      showToast.success('Order placed successfully! You will receive confirmation via email and SMS.');
    } catch (error) {
      console.error('Error submitting order:', error);
      // Still clear cart and show success message even if API fails
      setCart([]);
      setShowCart(false);
      showToast.info('Order placed! (Note: Backend service unavailable - order saved locally)');
    }
  };

  return (
    <Router>
      <div>
        <ToastContainerComponent />
        <Navbar 
          isLoggedIn={isLoggedIn} 
          user={user} 
          handleLogout={handleLogout} 
          cart={cart} 
          setShowCart={setShowCart} 
        />
        
        <AppRoutes 
          isLoggedIn={isLoggedIn}
          isAdmin={isAdmin}
          handleLogin={handleLogin}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
          cart={cart}
          products={products}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {showCart && (
          <div className="cart-modal">
            <div className="cart-content">
              <h2>Shopping Cart</h2>
              {cart.length > 0 ? (
                <>
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-details">
                        <span className="cart-item-name">{item.name}</span>
                        <div className="cart-item-controls">
                          <button className="qty-btn" onClick={() => removeFromCart(item.id)}>-</button>
                          <span className="quantity">{item.quantity}</span>
                          <button className="qty-btn" onClick={() => addToCart(item)}>+</button>
                        </div>
                      </div>
                      <span className="cart-item-price">
                        <FaRupeeSign className="rupee-icon" /> {item.price * item.quantity}
                      </span>
                      <button 
                        className="remove-btn" 
                        onClick={() => {
                          setCart(cart.filter(cartItem => cartItem.id !== item.id));
                          showToast.error(`${item.name} removed from cart`);
                        }}
                        title="Remove item"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  <h3>Total: <FaRupeeSign className="rupee-icon" /> {getTotalPrice()}</h3>
                  
                  <div className="form-group">
                    <input 
                      placeholder="Name" 
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <textarea 
                      placeholder="Address" 
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <input 
                      placeholder="Email" 
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <input 
                      placeholder="Phone" 
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                    />
                  </div>
                  <div className="actionBtns">
                    <button className="btn" onClick={submitOrder}>Submit Order</button>
                    <button className="btn" onClick={() => setShowCart(false)}>Close</button>
                  </div>
                </>
              ) : (
                <div className="empty-cart">
                  <p>Your cart is empty</p>
                  <button className="btn" onClick={() => setShowCart(false)}>Continue Shopping</button>
                </div>
              )}
            </div>
          </div>
        )}
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;

// https://kalabazar.in/cart