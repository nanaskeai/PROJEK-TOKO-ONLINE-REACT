import React from 'react';
import { motion } from 'framer-motion';

const testimonialsData = [
  { id: 1, name: 'Sarah J.', quote: 'The plants arrived in perfect condition. My home feels so much more alive now. Highly recommend!' },
  { id: 2, name: 'David L.', quote: 'Amazing selection and top-notch quality. The Fiddle Leaf Fig is stunning. Will definitely buy again.' },
  { id: 3, name: 'Emily R.', quote: 'Customer service was so helpful in guiding me to choose the right plants for my apartment.' },
];

const Testimonials: React.FC = () => {
  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="testimonials-grid">
          {testimonialsData.map((testimonial, i) => (
            <motion.div 
              key={testimonial.id} 
              className="testimonial-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              <p className="quote">"{testimonial.quote}"</p>
              <p className="author">- {testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
