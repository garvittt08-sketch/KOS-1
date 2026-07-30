'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

const LOADING_PHRASES = [
  'Tuning the melody…',
  'Weaving the memories…',
  'Painting the starlight…',
  'Composing the love…',
  'Almost there…',
];

export default function LoadingScreen() {
  const { isLoading, loadingProgress, setLoadingProgress, setLoading } = useAppStore();
  const [phrase, setPhrase] = useState(LOADING_PHRASES[0]);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Simulate loading progress
  useEffect(() => {
    if (!isLoading) return;

    let progress = 0;
    const speeds = [15, 8, 12, 6, 18, 10]; // variable speed for realism
    let speedIdx = 0;

    const tick = () => {
      progress += Math.random() * 3 + 0.5;
      if (progress >= 100) {
        progress = 100;
        setLoadingProgress(100);
        setTimeout(() => setLoading(false), 900);
        return;
      }
      setLoadingProgress(Math.min(progress, 100));
      const delay = speeds[speedIdx % speeds.length];
      speedIdx++;
      setTimeout(tick, delay);
    };

    setTimeout(tick, 200);
  }, [isLoading, setLoadingProgress, setLoading]);

  // Cycle through phrases
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setPhraseIndex((i) => {
        const next = (i + 1) % LOADING_PHRASES.length;
        setPhrase(LOADING_PHRASES[next]);
        return next;
      });
    }, 1400);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100000] flex flex-col items-center justify-center overflow-hidden bg-black"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          {/* Animated background orbs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute w-[600px] h-[600px] rounded-full opacity-20"
              style={{
                background: 'radial-gradient(circle, #7c3aed, transparent 70%)',
                top: '10%',
                left: '20%',
              }}
              animate={{
                x: [0, 40, -20, 0],
                y: [0, -30, 20, 0],
                scale: [1, 1.1, 0.95, 1],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute w-[500px] h-[500px] rounded-full opacity-15"
              style={{
                background: 'radial-gradient(circle, #ec4899, transparent 70%)',
                bottom: '15%',
                right: '15%',
              }}
              animate={{
                x: [0, -40, 20, 0],
                y: [0, 30, -20, 0],
                scale: [1, 0.95, 1.1, 1],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
            <motion.div
              className="absolute w-[400px] h-[400px] rounded-full opacity-10"
              style={{
                background: 'radial-gradient(circle, #06b6d4, transparent 70%)',
                top: '50%',
                left: '55%',
              }}
              animate={{
                x: [0, 30, -30, 0],
                y: [0, -40, 10, 0],
                scale: [1, 1.15, 0.9, 1],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />
          </div>

          {/* Star particles */}
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 60 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  width: Math.random() * 2 + 1,
                  height: Math.random() * 2 + 1,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: Math.random() * 0.7 + 0.1,
                }}
                animate={{
                  opacity: [null, 0.1, 0.8, 0.1],
                  scale: [1, 0.8, 1.3, 1],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 4,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          {/* Main content */}
          <div className="relative z-10 flex flex-col items-center gap-10 px-6 text-center">
            {/* Logo / Title */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="flex flex-col items-center gap-3"
            >
              {/* Music note icon */}
              <motion.div
                className="text-6xl"
                animate={{
                  rotate: [0, 10, -5, 8, 0],
                  scale: [1, 1.1, 0.95, 1.05, 1],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                🎵
              </motion.div>

              <div>
                <h1 className="font-display text-5xl md:text-7xl font-light tracking-widest text-white">
                  Eternal
                </h1>
                <h2
                  className="font-accent text-3xl md:text-4xl mt-1"
                  style={{
                    background: 'linear-gradient(135deg, #f5e6a3, #ec4899, #7c3aed)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Melody
                </h2>
              </div>
            </motion.div>

            {/* Animated phrase */}
            <motion.div
              className="h-6 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={phraseIndex}
                  className="text-white/50 text-sm font-body font-light tracking-widest uppercase"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  {phrase}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              className="w-64 md:w-80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {/* Track */}
              <div className="w-full h-px bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #7c3aed, #ec4899, #06b6d4)',
                    width: `${loadingProgress}%`,
                    boxShadow: '0 0 10px rgba(124,58,237,0.8)',
                    transition: 'width 0.1s ease',
                  }}
                />
              </div>

              {/* Percentage */}
              <div className="mt-3 flex justify-between items-center">
                <span className="text-white/30 text-xs font-mono tracking-widest">
                  {Math.round(loadingProgress).toString().padStart(3, '0')}
                </span>
                <span className="text-white/30 text-xs font-mono tracking-widest">100</span>
              </div>
            </motion.div>

            {/* Equalizer bars */}
            <motion.div
              className="flex items-end gap-1 h-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 rounded-full"
                  style={{
                    background: 'linear-gradient(to top, #7c3aed, #ec4899)',
                  }}
                  animate={{
                    height: [8, Math.random() * 24 + 8, 8],
                  }}
                  transition={{
                    duration: 0.8 + Math.random() * 0.6,
                    repeat: Infinity,
                    delay: i * 0.07,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </motion.div>
          </div>

          {/* Vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.8) 100%)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
