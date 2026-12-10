import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const AnimatedSection = ({ children, id, className = "" }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  // The `once: true` option ensures the animation only happens once.
  // `amount: 0.2` means the animation triggers when 20% of the element is visible.
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion || isInView ? "visible" : "hidden"}
      variants={{
        // The parent container will stagger the animation of its children.
        visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.2 } }
      }}
      className={`blueprint-section ${className}`}
    >
      <div className="blueprint-shell">
        {children}
      </div>
    </motion.section>
  );
};

export default AnimatedSection;