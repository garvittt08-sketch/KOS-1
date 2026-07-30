'use client';

import { motion, AnimatePresence } from 'framer-motion';

const LINES = [
  { text: 'Thank You',        font: 'display', size: 'clamp(3.5rem, 10vw, 9rem)', delay: 0.4  },
  { text: 'for existing.',    font: 'accent',  size: 'clamp(2rem,  6vw,  5rem)',  delay: 1.2  },
];

const SUB_LINES = [
  'For every note you have ever sung,',
  'for every smile that lit up the world,',
  'for simply being you —',
  'this will always be yours.',
];

export default function ThankYouMessage({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <div className="flex flex-col items-center gap-8">
          {/* Main headline */}
          <div className="flex flex-col items-center gap-1">
            {LINES.map((line, i) => (
              <motion.div
                key={i}
                className="overflow-hidden"
                initial={{ clipPath: 'inset(0 0 100% 0)' }}
                animate={{ clipPath: 'inset(0 0 0% 0)' }}
                transition={{
                  duration: 1.2,
                  delay: line.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <motion.span
                  className={`block font-${line.font} font-light`}
                  style={{
                    fontSize: line.size,
                    lineHeight: 1.05,
                    color: 'transparent',
                    backgroundImage:
                      i === 0
                        ? 'linear-gradient(135deg, #fff 20%, rgba(251,191,36,0.9) 50%, rgba(244,114,182,0.9) 80%)'
                        : 'linear-gradient(135deg, rgba(167,139,250,0.9) 0%, rgba(244,114,182,0.8) 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0 0 40px rgba(244,114,182,0.4))',
                  }}
                  initial={{ y: 80 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, delay: line.delay, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line.text}
                </motion.span>
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2, duration: 0.6, type: 'spring', stiffness: 150 }}
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            <motion.span
              className="text-2xl"
              animate={{ scale: [1, 1.3, 1], rotate: [0, 15, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              ♡
            </motion.span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent via-white/30 to-transparent" />
          </motion.div>

          {/* Sub lines */}
          <div className="flex flex-col items-center gap-2 max-w-lg">
            {SUB_LINES.map((line, i) => (
              <motion.p
                key={i}
                className="font-accent text-white/60 text-xl text-center"
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.9,
                  delay: 2.4 + i * 0.25,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {line}
              </motion.p>
            ))}
          </div>

          {/* Final glowing signature */}
          <motion.div
            className="mt-4 flex flex-col items-center gap-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              className="font-display font-light tracking-widest"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                color: 'transparent',
                backgroundImage:
                  'linear-gradient(135deg, #f5e6a3 0%, #c9a84c 50%, #f5e6a3 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                animation: 'shimmer 3s linear infinite',
              }}
            >
              — Eternal Melody —
            </motion.span>

            {/* Bottom glow bloom */}
            <motion.div
              className="pointer-events-none"
              style={{
                width: 400,
                height: 100,
                background:
                  'radial-gradient(ellipse at center, rgba(236,72,153,0.25) 0%, rgba(124,58,237,0.15) 40%, transparent 70%)',
                filter: 'blur(20px)',
              }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
