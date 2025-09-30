import React from 'react';
import './footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-sections">
        {/* Explore */}
        <div className="footer-section">
          <h4>Explore</h4>
          <ul>
            <li>Home</li>
            <li>Questions</li>
            <li>Articles</li>
            <li>Tutorials</li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li>FAQs</li>
            <li>Help</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Stay Connected */}
        <div className="footer-section">
          <h4>Stay connected</h4>
          <div className="social-icons">
            <span>🔵</span> {/* Facebook placeholder */}
            <span>🐦</span> {/* Twitter placeholder */}
            <span>📸</span> {/* Instagram placeholder */}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p>DEV@Deakin 2025</p>
        <div className="footer-links">
          <span>Privacy Policy</span>
          <span>Terms</span>
          <span>Code of Conduct</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
