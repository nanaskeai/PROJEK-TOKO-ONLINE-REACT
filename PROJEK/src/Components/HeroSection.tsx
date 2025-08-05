import React from 'react';
import { motion } from 'framer-motion';
import heroPlantImage from '../assets/image/hero-plant.jpg';


const HeroSection: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-container container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1>Bring The Nature Close To You</h1>
          <p>Find your favorite plants to decorate your home and make it a better place to live.</p>
          <motion.button 
            className="cta-button"
            whileHover={{ scale: 1.05, backgroundColor: "#155018" }}
            whileTap={{ scale: 0.95 }}
          >
            Shop Now
          </motion.button>
        </motion.div>
        <motion.div 
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          <div className="hero-image-bg"></div>
          <img src={heroPlantImage} alt="Fiddle Leaf Fig" className="hero-plant-img" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;