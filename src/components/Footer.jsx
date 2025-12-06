import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>About</h4>
          <p>Product Management System</p>
        </div>
        <div className="footer-section">
          <h4>Links</h4>
          <ul>
            <li><a href="#products">Home</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>surekant13997@gmail.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} Gamyam Assignment. All rights reserved.</p>
      </div>
    </footer>
  );
}
