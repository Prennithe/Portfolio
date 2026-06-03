import React from 'react';
import { motion } from 'framer-motion';

export default function PremiumCard({ children, className = '', hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { y: -2, boxShadow: '0 0 0 1px rgba(16,185,129,0.18), 0 0 34px rgba(16,185,129,0.18)' } : undefined}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={
        'rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-5 ' +
        'hover:border-emerald-400/25 transition-colors ' +
        className
      }
    >
      {children}
    </motion.div>
  );
}

