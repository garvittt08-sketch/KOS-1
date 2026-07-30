'use client';

import { motion } from 'framer-motion';

const TITLE_LINES = ['Eternal', 'Melody'];
const CHARS_LINE_1 = 'Eternal'.split('');
const CHARS_LINE_2 = 'Melody'.split('');

export default function HeroText() {
  return (
    <div className="flex flex-col items-center gap-2 md:gap-4">
      {/* Line 1 — "Eternal" */}
      <div
        className="flex items-end overflow-hidden"
        style={{ perspective: '1000px' }}
        aria-label="Eternal Melody"
      >
        {CHARS_LINE_1.map((char, i) => (
          <motion.span
            key={i}
            className="inline-block font-display font-light tracking-tight select-none"
            style={{
              fontSize: 'clamp(4rem, 12vw, 11rem)',
              lineHeight: 1,
              color: 'transparent',
              backgroundImage:
                'linear-gradient(180deg, rgba(255,255,255,1) 40%, rgba(255,255,255,0.4) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              textShadow: '0 0 80px rgba(200,160,255,0.3)',
            }}
            initial={{ opacity: 0, y: 100, rotateX: -80 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
              type: 'spring',
              stiffness: 80,
              damping: 16,
              delay: 0.5 + i * 0.06,
            }}
          >
            {char}
          </motion.span>
        ))}
      </div>

      {/* Divider dot */}
      <motion.div
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: 'linear-gradient(135deg, #ec4899, #7c3aed)' }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 200 }}
      />

      {/* Line 2 — "Melody" (gradient + glow) */}
      <div
        className="flex items-end overflow-hidden"
        style={{ perspective: '1000px' }}
      >
        {CHARS_LINE_2.map((char, i) => (
          <motion.span
            key={i}
            className="inline-block font-accent select-none"
            style={{
              fontSize: 'clamp(3rem, 10vw, 9rem)',
              lineHeight: 1,
              color: 'transparent',
              backgroundImage:
                'linear-gradient(135deg, #f5e6a3 0%, #f9a8d4 35%, #c084fc 65%, #818cf8 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 30px rgba(192,132,252,0.6))',
            }}
            initial={{ opacity: 0, y: 80, rotateX: -60 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
              type: 'spring',
              stiffness: 70,
              damping: 14,
              delay: 0.9 + i * 0.08,
            }}
          >
            {char}
          </motion.span>
        ))}
      </div>

      {/* Glow bloom under title */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          width: '60vw',
          height: '20vh',
          background:
            'radial-gradient(ellipse at center, rgba(124,58,237,0.25) 0%, rgba(236,72,153,0.1) 50%, transparent 70%)',
          filter: 'blur(40px)',
          zIndex: -1,
        }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 1.5 }}
      />
    </div>
  );
}
