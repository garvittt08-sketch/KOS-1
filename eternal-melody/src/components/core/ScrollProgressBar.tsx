'use client';

import { motion, useSpring } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { useEffect } from 'react';

export default function ScrollProgressBar() {
  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const scaleX = useSpring(scrollProgress, { stiffness: 400, damping: 40 });

  useEffect(() => {
    scaleX.set(scrollProgress);
  }, [scrollProgress, scaleX]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[9999] origin-left pointer-events-none"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #7c3aed 0%, #ec4899 50%, #06b6d4 100%)',
        boxShadow: '0 0 8px rgba(236,72,153,0.8)',
      }}
    />
  );
}
