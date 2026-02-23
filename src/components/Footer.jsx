import React from "react";
import "../styles/footer.css"; 
import { FaInstagram, FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-titles">
          <h1>JERAPHIC TECHNOLOGIES</h1>
          <h3>Smart IT Solutions</h3>
        </div>

        <div className="footer-address">
          <FaMapMarkerAlt className="footer-icon" />
          <p>
            742 A, 2nd A Cross Rd,<br />
            PNS Layout, HRBR Layout,<br />
            Kalyan Nagar, Bengaluru,<br />
            Karnataka 560043
          </p>
        </div>

        <div className="footer-links">
          <h4>Policies</h4>
          <ul>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Return Policy</li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-icons">
          <FaWhatsapp />
          <FaInstagram />
          <FaPhoneAlt />
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} JERAPHIC TECHNOLOGIES
      </div>
    </footer>
  );
};

export default Footer;

