import React from 'react';
import { motion } from 'framer-motion';
import promoImage from '../assets/image/promo-image.jpg'

const PromoSection: React.FC = () => {
  return (
    <section className="promo">
      <div className="promo-container container">
        <motion.div 
          className="promo-image"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          <img src={promoImage} alt="Plant in a pot" />
        </motion.div>
        <motion.div 
          className="promo-content"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          <h2>Grow Plant for A Better Life</h2>
          <p>Plants are more than just decoration. They purify the air, reduce stress, and improve your overall well-being. Start your plant journey with us and experience the benefits.</p>
          <button className="learn-more-btn">Learn More</button>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoSection;
