// components/AnimatedCrescent.js
import React from 'react';
import { motion } from 'framer-motion';

const AnimatedCrescent = ({ size = 120 }) => {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: [
            '0 0 30px rgba(212, 175, 55, 0.4)',
            '0 0 60px rgba(212, 175, 55, 0.8)',
            '0 0 30px rgba(212, 175, 55, 0.4)',
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          width: size,
          height: size,
          filter: 'blur(20px)',
        }}
      />
      
      {/* Crescent Moon */}
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        className="relative z-10"
        animate={{
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <defs>
          <radialGradient id="crescentGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="1" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.8" />
          </radialGradient>
        </defs>
        {/* Outer glow circle */}
        <circle
          cx="60"
          cy="60"
          r="55"
          fill="url(#crescentGradient)"
          opacity="0.3"
        />
        {/* Crescent shape */}
        <path
          d="M60 20 A40 40 0 0 1 60 100 A40 40 0 0 0 60 20 Z"
          fill="#d4af37"
          opacity="0.9"
        />
        <path
          d="M60 30 A30 30 0 0 0 60 90 A30 30 0 0 1 60 30 Z"
          fill="#fef3c7"
        />
      </motion.svg>
    </motion.div>
  );
};

export default AnimatedCrescent;

