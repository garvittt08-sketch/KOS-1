'use client';

import { motion } from 'framer-motion';

const FACTS = [
  { icon: '✦', label: 'Beauty',   value: 'Timeless'    },
  { icon: '♪', label: 'Voice',    value: 'Enchanting'  },
  { icon: '✿', label: 'Smile',    value: 'Radiant'     },
  { icon: '♡', label: 'Soul',     value: 'Unforgettable' },
];

const QUOTE =
  '"In her smile, I see something more beautiful than the stars."';

export default function PhotoCaption() {
  return (
    <div className="flex flex-col gap-8 text-center lg:text-left">

      {/* Pull quote */}
      <motion.blockquote
        className="relative"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Opening mark */}
        <span
          className="absolute -top-4 -left-2 font-display text-6xl leading-none pointer-events-none select-none"
          style={{ color: 'rgba(244,114,182,0.25)' }}
          aria-hidden="true"
        >
          ❝
        </span>

        <p className="font-accent text-white/70 text-xl leading-relaxed pl-4">
          {QUOTE}
        </p>

        <motion.div
          className="mt-3 h-px w-12 lg:ml-0 mx-auto"
          style={{ background: 'linear-gradient(90deg, #f472b6, #7c3aed)' }}
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
        />
      </motion.blockquote>

      {/* Attributes grid */}
      <div className="grid grid-cols-2 gap-3">
        {FACTS.map((fact, i) => (
          <motion.div
            key={fact.label}
            className="relative flex flex-col items-center lg:items-start gap-1 p-3 rounded-xl"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.2 + i * 0.1,
            }}
            whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.06)' }}
          >
            <span className="text-lg">{fact.icon}</span>
            <span className="text-white/30 text-xs font-mono tracking-widest uppercase">
              {fact.label}
            </span>
            <span
              className="text-sm font-body font-medium"
              style={{
                background: 'linear-gradient(135deg, #f5e6a3, #f472b6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {fact.value}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Decorative floating elements */}
      <motion.div
        className="flex flex-col gap-3 items-center lg:items-start"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        {/* Animated sparkle row */}
        <div className="flex gap-2 items-center">
          {['✦', '·', '✧', '·', '✦', '·', '✧'].map((s, i) => (
            <motion.span
              key={i}
              className="text-white/20 text-xs"
              animate={{ opacity: [0.1, 0.8, 0.1], scale: [0.8, 1.2, 0.8] }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              {s}
            </motion.span>
          ))}
        </div>

        {/* Hover hint */}
        <p className="text-white/20 text-xs font-body tracking-widest">
          Hover the photo for 3D effect
        </p>
      </motion.div>
    </div>
  );
}
