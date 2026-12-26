import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Editorial route wrapper giving every page a silky fade-lift entrance & exit.
 */
export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

/**
 * Razor-thin luminous gold reading-progress hairline along the top edge.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, #8c621c 0%, var(--gold-light) 50%, #f1d08a 100%)',
        boxShadow: '0 0 10px rgba(210,157,75,0.65)',
        zIndex: 180,
        pointerEvents: 'none',
      }}
    />
  );
};
