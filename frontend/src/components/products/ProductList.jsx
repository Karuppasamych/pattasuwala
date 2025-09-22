import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { showToast } from '../common';
import { FaShoppingCart, FaHeart, FaRegHeart, FaRupeeSign } from 'react-icons/fa';
import './ProductList.css';
import img1 from '../../../src/images/1.jpg'
import img2 from '../../../src/images/2.jpg'

const API_BASE = 'http://localhost:5000/api';

const ProductList = ({ addToCart, removeFromCart, cart, isAdmin = false }) => {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  
  // Fetch all products on component mount
  useEffect(() => {
    fetchAllProducts();
    fetchCategories();
  }, []);
  
  const fetchAllProducts = async () => {
    try {
      // In a real app, you would fetch all products from an API
      // For now, we'll combine all the default products
      const response = await axios.get(`${API_BASE}/products`);
        setProducts(response.data);
        setSelectedCategory(categoryId);
      const allProducts = [
        { id: 1, name: 'Electric Sparklers', price: 25, image: img1, category: 1 },
        { id: 2, name: 'Color Sparklers', price: 30, image: img2, category: 1 },
        { id: 3, name: 'Sky Rocket', price: 150, image: img1, category: 2 },
        { id: 4, name: 'Whistling Rocket', price: 120, image: img1, category: 2 },
        { id: 5, name: 'Chakkar', price: 50, image: img2, category: 3 },
        { id: 6, name: 'Ground Spinner', price: 75, image: img1, category: 3 },
        { id: 7, name: 'Small Flower Pot', price: 80, image: img2, category: 4 },
        { id: 8, name: 'Big Flower Pot', price: 120, image: img1, category: 4 },
        { id: 9, name: 'Atom Bomb', price: 100, image: img2, category: 5 },
        { id: 10, name: 'Thunder Bomb', price: 150, image: img1, category: 5 }
      ];
      
      // setProducts(allProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
      showToast.error('Failed to load products');
    }
  };

    // const fetchProducts = async (categoryId) => {
    //   try {
    //     const response = await axios.get(`${API_BASE}/products/${categoryId}`);
    //     setProducts(response.data);
    //     setSelectedCategory(categoryId);
    //   } catch (error) {
    //     console.error('Error fetching products:', error);
    //     // Set default products if API fails
    //     const defaultProducts = {
    //       1: [ // Sparklers
    //         { id: 1, name: 'Electric Sparklers', price: 25, image: 'https://images.unsplash.com/photo-1530795420892-0853b9d38c2d?w=300&h=200&fit=crop' },
    //         { id: 2, name: 'Color Sparklers', price: 30, image: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=300&h=200&fit=crop' }
    //       ],
    //       2: [ // Rockets
    //         { id: 3, name: 'Sky Rocket', price: 150, image: 'https://images.unsplash.com/photo-1532456745301-b2c645d8b80d?w=300&h=200&fit=crop' },
    //         { id: 4, name: 'Whistling Rocket', price: 120, image: 'https://images.unsplash.com/photo-1468276311594-df7cb65d8df6?w=300&h=200&fit=crop' }
    //       ],
    //       3: [ // Ground Spinners
    //         { id: 5, name: 'Chakkar', price: 50, image: 'https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?w=300&h=200&fit=crop' },
    //         { id: 6, name: 'Ground Spinner', price: 75, image: 'https://images.unsplash.com/photo-1481162854517-d9e353af153d?w=300&h=200&fit=crop' }
    //       ],
    //       4: [ // Flower Pots
    //         { id: 7, name: 'Small Flower Pot', price: 80, image: 'https://images.unsplash.com/photo-1514912885225-5c9f65eaf5d5?w=300&h=200&fit=crop' },
    //         { id: 8, name: 'Big Flower Pot', price: 120, image: 'https://images.unsplash.com/photo-1533230464075-cad7df0f2652?w=300&h=200&fit=crop' }
    //       ],
    //       5: [ // Bombs
    //         { id: 9, name: 'Atom Bomb', price: 100, image: 'https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?w=300&h=200&fit=crop' },
    //         { id: 10, name: 'Thunder Bomb', price: 150, image: 'https://images.unsplash.com/photo-1552673597-e3cd6747a996?w=300&h=200&fit=crop' }
    //       ]
    //     };
    //     setProducts(defaultProducts[categoryId] || []);
    //     setSelectedCategory(categoryId);
    //   }
    // };
  
  const fetchCategories = async () => {
    try {
      // In a real app, you would fetch categories from an API
      const response = await axios.get(`${API_BASE}/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  
  const filterByCategory = (categoryId) => {
    setSelectedCategory(categoryId);
  };
  
  const toggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
      showToast.info('Removed from wishlist');
    } else {
      setWishlist([...wishlist, productId]);
      showToast.success('Added to wishlist');
    }
  };
  
  // Get filtered products based on selected category
  const filteredProducts = selectedCategory 
    ? products.filter(product => product.category === selectedCategory)
    : products;
  console.log(categories,'categoriesKK')
  return (
    <div className="product-list-container">
      {isAdmin && (
        <div className="category-filter">
          <h3>Shop Categories</h3>
          <div className="category-buttons">
            <button 
              className={selectedCategory === null ? 'active' : ''} 
              onClick={() => setSelectedCategory(null)}
            >
              All
            </button>
            {categories.map(category => (
              <div key={category.id} className="category-button-container">
                <button
                  className={`${selectedCategory === category.id ? 'active' : ''} ${category.disabled == 1 ? 'disabled' : ''}`}
                  onClick={() => !category.disabled && filterByCategory(category.id)}
                  disabled={category.disabled == 1}
                >
                  {category.icon} {category.name}
                </button>
                {category.disabled == 1 && <div className="out-of-stock-overlay">OUT OF STOCK</div>}
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div className="products-grid">
        {filteredProducts.map(product => {
          const cartItem = cart.find(item => item.id === product.id);
          const quantity = cartItem ? cartItem.quantity : 0;
          const isWishlisted = wishlist.includes(product.id);
          
          return (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={img1} alt={product.name} />
                <button 
                  className={`wishlist-btn ${isWishlisted ? 'wishlisted' : ''}`}
                  onClick={() => toggleWishlist(product.id)}
                  title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                >
                  {isWishlisted ? <FaHeart /> : <FaRegHeart />}
                </button>
              </div>
              <h3>{product.name}</h3>
              <div className="price-cart-container">
                <p className="product-price"><FaRupeeSign className="rupee-icon" /> {product.price}</p>
                
                {quantity === 0 ? (
                  <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                    <FaShoppingCart />
                  </button>
                ) : (
                <div className="quantity-controls">
                  <button className="qty-btn" onClick={() => removeFromCart(product.id)}>-</button>
                  <span className="quantity">{quantity}</span>
                  <button className="qty-btn" onClick={() => addToCart(product)}>+</button>
                </div>
              )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;