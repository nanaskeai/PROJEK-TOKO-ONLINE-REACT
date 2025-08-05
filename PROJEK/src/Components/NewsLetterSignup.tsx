import React from 'react';
import { motion } from 'framer-motion';

const NewsletterSignup: React.FC = () => {
  return (
    <section className="newsletter">
      <motion.div 
        className="newsletter-container container"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
      >
        <h3>Stay In The Loop With Special Offers, Plant Parenting Tips, & More.</h3>
        <form className="newsletter-form">
          <input type="email" placeholder="Enter Your Email" required />
          <button type="submit">Subscribe</button>
        </form>
      </motion.div>
    </section>
  );
};

export default NewsletterSignup;
