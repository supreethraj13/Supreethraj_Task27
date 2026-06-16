import React, { useState } from 'react';
import './App.css';

export default function App() {
  
  const shoeCatalog = [
    { id: 101, name: "Air Max Runner", price: 4999, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300" },
    { id: 102, name: "Classic White Sneaker", price: 2999, img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300" },
    { id: 103, name: "Sporty Neon Trainer", price: 3500, img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300" },
    { id: 104, name: "Street Wear High-Tops", price: 5500, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=300" }
  ];

  
  const [cart, setCart] = useState([]);

  
  function addToCart(shoe) {
    
    const existingItem = cart.find(item => item.id === shoe.id);

    if (existingItem) {
      
      const updatedCart = cart.map(item => 
        item.id === shoe.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCart(updatedCart);
    } else {
      
      setCart([...cart, { ...shoe, quantity: 1 }]);
    }
  }

  
  function removeFromCart(shoeId) {
    const existingItem = cart.find(item => item.id === shoeId);

    if (existingItem.quantity === 1) {
      
      const filteredCart = cart.filter(item => item.id !== shoeId);
      setCart(filteredCart);
    } else {
      
      const updatedCart = cart.map(item => 
        item.id === shoeId ? { ...item, quantity: item.quantity - 1 } : item
      );
      setCart(updatedCart);
    }
  }

  
  let totalCost = 0;
  for (let i = 0; i < cart.length; i++) {
    totalCost += cart[i].price * cart[i].quantity;
  }

  return (
    <div className="store-wrapper">
      <header className="store-header">
        <h1>👟 KickStop Online Store</h1>
      </header>

      <div className="main-layout">
        
        {/* LEFT COLUMN: SHOE CATALOG DISPLAY */}
        <section className="catalog-section">
          <h2>Available Shoes</h2>
          <div className="shoe-grid">
            {shoeCatalog.map(shoe => (
              <div key={shoe.id} className="shoe-card">
                <img src={shoe.img} alt={shoe.name} className="shoe-image" />
                <div className="shoe-details">
                  <h3>{shoe.name}</h3>
                  <p className="price">₹{shoe.price}</p>
                  <button className="add-btn" onClick={() => addToCart(shoe)}>
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {}
        <aside className="cart-section">
          <h2>Your Shopping Cart</h2>
          
          {cart.length === 0 ? (
            <p className="empty-cart-text">Your cart feels lonely. Add a pair!</p>
          ) : (
            <div>
              <div className="cart-items-container">
                {cart.map(item => (
                  <div key={item.id} className="cart-row-item">
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      <p>₹{item.price} &times; {item.quantity}</p>
                    </div>
                    <div className="item-actions">
                      {}
                      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                        {item.quantity === 1 ? "🗑️ Remove" : "➖ Decrease"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* CART TOTAL SUMMARY BLOCK */}
              <div className="cart-summary-total">
                <h3>Total Cost: ₹{totalCost}</h3>
                <button className="checkout-btn" onClick={() => alert("Proceeding to payment Gateway...")}>
                  Proceed to Checkout
                </button>
              </div>
            </div>
          )}
        </aside>

      </div>
    </div>
  );
}