import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import BannerCarousel from '../../BannerCarousel';
import { Login } from '../auth';
import { ProductList } from '../products';

const AppRoutes = ({ 
  isLoggedIn, 
  isAdmin, 
  handleLogin, 
  addToCart, 
  removeFromCart, 
  cart, 
  products, 
  selectedCategory, 
  setSelectedCategory 
}) => {
  return (
    <Routes>
      <Route 
        path="/login" 
        element={isLoggedIn ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} 
      />
      
      <Route 
        path="/categories/:id" 
        element={
          <>
            <BannerCarousel />
            <div>
              <button className="btn" onClick={() => setSelectedCategory(null)}>
                Back to Home
              </button>
              {selectedCategory && (
                <div className="products">
                  {products.map(product => {
                    const cartItem = cart.find(item => item.id === product.id);
                    const quantity = cartItem ? cartItem.quantity : 0;
                    
                    return (
                      <div key={product.id} className="product-card">
                        <img src={product.image} alt={product.name} />
                        <h3>{product.name}</h3>
                        <p>₹{product.price}</p>
                        
                        {quantity === 0 ? (
                          <button className="btn" onClick={() => addToCart(product)}>
                            Add to Cart
                          </button>
                        ) : (
                          <div className="quantity-controls">
                            <button className="qty-btn" onClick={() => removeFromCart(product.id)}>-</button>
                            <span className="quantity">{quantity}</span>
                            <button className="qty-btn" onClick={() => addToCart(product)}>+</button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        } 
      />
      
      <Route 
        path="/" 
        element={
          <>
            <BannerCarousel />
            <ProductList 
              addToCart={addToCart} 
              removeFromCart={removeFromCart} 
              cart={cart} 
              isAdmin={isAdmin} 
            />
          </>
        } 
      />

      <Route 
        path="/about" 
        element={
          <div className="page-container">
            <h1>About Us</h1>
            <p>PattasuWala is your premier destination for high-quality crackers and fireworks.</p>
          </div>
        } 
      />

      <Route 
        path="/contact" 
        element={
          <div className="page-container">
            <h1>Contact Us</h1>
            <p>Get in touch with us for any queries or support.</p>
          </div>
        } 
      />

      <Route 
        path="/categories" 
        element={
          <>
            <BannerCarousel />
            <ProductList 
              addToCart={addToCart} 
              removeFromCart={removeFromCart} 
              cart={cart} 
              isAdmin={isAdmin} 
            />
          </>
        } 
      />
    </Routes>
  );
};

export default AppRoutes;