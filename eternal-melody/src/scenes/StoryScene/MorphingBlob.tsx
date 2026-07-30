'use client';

import { motion } from 'framer-motion';

interface MorphingBlobProps {
  color: string;
  size: number;
  x: string;
  y: string;
  duration?: number;
  delay?: number;
}

const BORDER_RADIUS_KEYFRAMES = [
  '60% 40% 30% 70% / 60% 30% 70% 40%',
  '30% 60% 70% 40% / 50% 60% 30% 60%',
  '50% 60% 30% 60% / 30% 60% 70% 40%',
  '70% 30% 50% 50% / 30% 30% 70% 70%',
  '60% 40% 30% 70% / 60% 30% 70% 40%',
];

export default function MorphingBlob({
  color,
  size,
  x,
  y,
  duration = 18,
  delay = 0,
}: MorphingBlobProps) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        width:  size,
        height: size,
        left:   x,
        top:    y,
        transform: 'translate(-50%, -50%)',
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: 'blur(60px)',
      }}
      animate={{
        borderRadius: BORDER_RADIUS_KEYFRAMES,
        x: [0, 30, -20, 10, 0],
        y: [0, -20, 30, -10, 0],
        scale: [1, 1.08, 0.96, 1.04, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    />
  );
}
