'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function StoryTimeline({ count }: { count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 20%'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={ref}
      className="absolute left-8 md:left-1/2 top-0 bottom-0 pointer-events-none"
      style={{ transform: 'translateX(-50%)' }}
      aria-hidden="true"
    >
      {/* Track */}
      <div
        className="absolute inset-x-0 top-0 bottom-0 w-px mx-auto"
        style={{ background: 'rgba(255,255,255,0.05)' }}
      />

      {/* Filled progress */}
      <motion.div
        className="absolute inset-x-0 top-0 w-px mx-auto origin-top"
        style={{
          scaleY,
          background:
            'linear-gradient(to bottom, #7c3aed, #ec4899, #f59e0b, #06b6d4)',
          boxShadow: '0 0 6px rgba(124,58,237,0.6)',
        }}
      />

      {/* Glowing particle that travels down */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
        style={{
          top: useTransform(scrollYProgress, [0, 1], ['0%', '100%']),
          background: 'radial-gradient(circle, #fff 0%, #7c3aed 60%, transparent 100%)',
          boxShadow: '0 0 12px rgba(124,58,237,0.9), 0 0 24px rgba(236,72,153,0.5)',
        }}
      />
    </div>
  );
}
