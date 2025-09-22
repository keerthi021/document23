import React, { useState } from "react";
import "./App.css";

// Local images
import homeBg from "./images/backgroundhome.jpg";
import aboutBg from "./images/backgroundabout.jpg";

import iphone16 from "./images/iphone17.jpg";
import iphone17air from "./images/iphone17air1.jpg";
import iphone17pro1 from "./images/iphone17pro1.jpg";

import macbookPro1 from "./images/newmacbook3.jpg";
import macbookAir1 from "./images/mackbook11.jpg";
import macbook16 from "./images/newmacbook1.jpg";

function App() {
  const [cart, setCart] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false); // hamburger toggle

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const phones = [
    { name: "iPhone 17", price: "$799", features: ["6.1-inch display", "Dual Camera", "A18 Chip"], img: iphone16 },
    { name: "iPhone 17 Air", price: "$999", features: ["6.5-inch display", "Single Camera", "A19 Chip"], img: iphone17air },
    { name: "iPhone 17 Pro", price: "$1200", features: ["6.7-inch display", "Triple Camera", "A19 Pro Chip"], img: iphone17pro1 },
  ];

  const laptops = [
    { name: "MacBook Pro 14", price: "$1999", features: ["14-inch display", "M3 Pro Chip", "16GB RAM"], img: macbookPro1 },
    { name: "MacBook Air", price: "$1299", features: ["13-inch display", "M3 Chip", "8GB RAM"], img: macbookAir1 },
    { name: "MacBook 16", price: "$2499", features: ["16-inch display", "M3 Max Chip", "32GB RAM"], img: macbook16 },
  ];

  return (
    <div className="container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="logo">MyStore</div>

          {/* Hamburger icon */}
          <div className="hamburger" onClick={toggleMenu}>
            <span className={`bar ${menuOpen ? "open" : ""}`}></span>
            <span className={`bar ${menuOpen ? "open" : ""}`}></span>
            <span className={`bar ${menuOpen ? "open" : ""}`}></span>
          </div>

          <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#products" onClick={() => setMenuOpen(false)}>Products</a></li>
            <li><a href="#cart" onClick={() => setMenuOpen(false)}>Cart ({cart.length})</a></li>
          </ul>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="home-section">
        <video autoPlay muted loop playsInline className="bg-video">
          <source src="/videos/bgvideo1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="home-content">
          <h1>Welcome to MyStore</h1>
          <p>Discover the best tech products and deals right here.</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section" style={{ backgroundImage: `url(${aboutBg})` }}>
        <div className="about-overlay">
          <div className="about-content">
            <h2>About Our Products</h2>
            <p>Latest iPhones and MacBooks with sleek design and cutting-edge performance.</p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products-section">
        <h2>Phones</h2>
        <div className="product-grid">
          {phones.map((prod, index) => (
            <div key={index} className="product-card">
              <img src={prod.img} alt={prod.name} />
              <h3>{prod.name}</h3>
              <p className="price">{prod.price}</p>
              <ul className="features">
                {prod.features.map((f, idx) => (<li key={idx}>{f}</li>))}
              </ul>
              <button onClick={() => addToCart(prod)}>Add to Cart</button>
            </div>
          ))}
        </div>

        <h2>Laptops</h2>
        <div className="product-grid">
          {laptops.map((prod, index) => (
            <div key={index} className="product-card">
              <img src={prod.img} alt={prod.name} />
              <h3>{prod.name}</h3>
              <p className="price">{prod.price}</p>
              <ul className="features">
                {prod.features.map((f, idx) => (<li key={idx}>{f}</li>))}
              </ul>
              <button onClick={() => addToCart(prod)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* Cart Section */}
      <section id="cart">
        <h2>Cart ({cart.length} Items)</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="cart-details">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Remove</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.price}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() =>
                          setCart(cart.filter((_, i) => i !== index))
                        }
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="total">
              Total: ${cart.reduce((acc, item) => acc + parseInt(item.price.replace("$", "")), 0)}
            </div>
            <button className="checkout-btn">Checkout</button>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
