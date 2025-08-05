import React from 'react';
import { motion } from 'framer-motion';

// Anda bisa menggunakan ikon dari library seperti react-icons
// npm install react-icons
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <motion.footer 
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Kolom 1: Logo dan Sosial Media */}
          <div className="footer-col footer-col-about">
            <h3 className="footer-logo">Plants Avenue</h3>
            <p className="footer-about-text">
              Kami menyediakan tanaman berkualitas tinggi untuk menghijaukan ruang Anda dan membawa alam lebih dekat dengan Anda.
            </p>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebookF /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter /></a>
            </div>
          </div>

          {/* Kolom 2: Link Cepat */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#shop">Shop All</a></li>
              <li><a href="#bestsellers">Best Sellers</a></li>
              <li><a href="#care">Plant Care</a></li>
              <li><a href="#about">About Us</a></li>
            </ul>
          </div>

          {/* Kolom 3: Bantuan */}
          <div className="footer-col">
            <h4>Help</h4>
            <ul>
              <li><a href="#faq">FAQs</a></li>
              <li><a href="#shipping">Shipping & Returns</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Kolom 4: Kontak */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul>
              <li>support@plantsavenue.com</li>
              <li>(021) 123-4567</li>
              <li>Jl. Hijau Raya No. 123, Jakarta</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Plants Avenue. All Rights Reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
