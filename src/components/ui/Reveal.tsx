import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: 'bottom' | 'left' | 'right';
}

/** Scroll-triggered entrance with 3D flip-up, blur-in and spring-like easing. */
const Reveal = ({ children, className = '', delay = 0, from = 'bottom' }: RevealProps) => {
  const x = from === 'left' ? -60 : from === 'right' ? 60 : 0;
  const y = from === 'bottom' ? 50 : 0;
  return (
    <motion.div
      initial={{ opacity: 0, x, y, rotateX: from === 'bottom' ? 18 : 0, rotateY: x ? (x < 0 ? -14 : 14) : 0, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotateX: 0, rotateY: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
