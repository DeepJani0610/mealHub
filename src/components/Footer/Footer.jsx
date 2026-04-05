import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>🍽️</span>
              <span>MealHub</span>
            </div>
            <p className="footer-tagline">One App. Many Kitchens.</p>
            <p className="footer-desc">
              Connecting you to the best cloud kitchens in your city, one
              delicious meal at a time.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-btn" aria-label="Twitter">𝕏</a>
              <a href="#" className="social-btn" aria-label="Instagram">📸</a>
              <a href="#" className="social-btn" aria-label="Facebook">f</a>
            </div>
          </div>

          <div className="footer-links-group">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/explore">Explore Meals</Link></li>
              <li><Link to="/about">About Us</Link></li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Refund Policy</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h4>Get the App</h4>
            <div className="app-badges">
              <a href="#" className="app-badge">🍎 App Store</a>
              <a href="#" className="app-badge">🤖 Play Store</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 MealHub. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
