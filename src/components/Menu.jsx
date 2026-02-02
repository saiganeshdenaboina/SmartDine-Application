import React, { useState, useEffect } from 'react';
import '../styles/Menu.css';
import { menuItems as mockMenuItems } from '../data/mockData';

/**
 * Menu Component
 * Displays all available food items as cards
 * Users can add items to cart
 */
function Menu({ cart, setCart }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [items, setItems] = useState(mockMenuItems);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch('http://localhost:8080/api/foods')
      .then(async res => {
        if (!res.ok) throw new Error(await res.text());
        return res.json();
      })
      .then(data => {
        // map backend fields to frontend shape if needed
        const mapped = data.map(it => ({
          id: it.id,
          name: it.name,
          category: it.category || 'Uncategorized',
          price: typeof it.price === 'number' ? it.price : parseFloat(it.price || 0),
          availability: it.available !== undefined ? it.available : true,
          image: it.image || '🍽️'
        }));
        setItems(mapped);
      })
      .catch(() => {
        // keep mock data on error
      })
      .finally(() => setLoading(false));
  }, []);

  // Extract unique categories from items
  const categories = ['All', ...new Set(items.map(item => item.category))];

  // Filter items by selected category
  const filteredItems = selectedCategory === 'All'
    ? items
    : items.filter(item => item.category === selectedCategory);

  /**
   * Add item to cart
   * If item already exists, increase quantity
   */
  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  return (
    <div className="menu">
      {/* Header */}
      <div className="menu-header">
        <h2>Our Menu</h2>
        <p>Choose from our delicious selection</p>
      </div>

      {/* Category Filter */}
      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category}
            className={`category-button ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="menu-grid">
        {filteredItems.map(item => (
          <div key={item.id} className="menu-card">
            {/* Item Image/Emoji */}
            <div className="item-image">
              {item.image}
            </div>

            {/* Item Details */}
            <div className="item-details">
              <h3 className="item-name">{item.name}</h3>
              <p className="item-category">{item.category}</p>
            </div>

            {/* Availability Status */}
            <div className={`availability-badge ${item.availability ? 'available' : 'out-of-stock'}`}>
              {item.availability ? '✓ Available' : '✗ Out of Stock'}
            </div>

            {/* Price and Action */}
            <div className="item-footer">
              <span className="item-price">₹{item.price.toFixed(2)}</span>
              <button
                className={`add-to-cart-button ${!item.availability ? 'disabled' : ''}`}
                onClick={() => addToCart(item)}
                disabled={!item.availability}
              >
                {item.availability ? 'Add to Cart' : 'Unavailable'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="empty-state">
          <p>No items available in this category</p>
        </div>
      )}
    </div>
  );
}

export default Menu;
