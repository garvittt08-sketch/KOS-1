'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

interface Egg {
  id: string;
  emoji: string;
  label: string;
  hint: string;
  message: string;
  color: string;
}

const EGGS: Egg[] = [
  {
    id: 'star',
    emoji: '⭐',
    label: 'Wishing Star',
    hint: 'Make a wish',
    message: 'Your wish has been sent to the stars. They will keep it safe.',
    color: '#f59e0b',
  },
  {
    id: 'butterfly',
    emoji: '🦋',
    label: 'Flutter',
    hint: 'A free spirit',
    message: 'Like a butterfly, she transforms every ordinary moment into something magical.',
    color: '#a78bfa',
  },
  {
    id: 'moon',
    emoji: '🌙',
    label: 'Moonlight',
    hint: 'Night whispers',
    message: 'Every night the moon watches over her, keeping all her dreams safe until morning.',
    color: '#60a5fa',
  },
  {
    id: 'flower',
    emoji: '🌸',
    label: 'Blossom',
    hint: 'Always blooming',
    message: 'She blooms wherever she stands, turning every place into a garden.',
    color: '#f472b6',
  },
  {
    id: 'music',
    emoji: '🎵',
    label: 'The Note',
    hint: 'The original',
    message: 'This note was the first sound she ever made that changed the world.',
    color: '#34d399',
  },
  {
    id: 'heart',
    emoji: '💫',
    label: 'Stardust',
    hint: 'We are made of it',
    message: 'She is made of stardust and moonbeams and every beautiful thing the universe ever created.',
    color: '#fb7185',
  },
];

export default function EasterEggs() {
  const [found, setFound] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<Egg | null>(null);
  const { addEasterEgg } = useAppStore();

  const handleEggClick = (egg: Egg) => {
    if (!found.has(egg.id)) {
      setFound((prev) => new Set([...prev, egg.id]));
      addEasterEgg(egg.id);
    }
    setActive(egg);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <div className="flex items-center gap-3">
        <span className="block h-px w-8 bg-white/10" />
        <span className="text-white/25 text-xs font-body tracking-widest uppercase">
          {found.size}/{EGGS.length} secrets found
        </span>
        <span className="block h-px w-8 bg-white/10" />
      </div>

      {/* Egg grid */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        {EGGS.map((egg) => {
          const isFound = found.has(egg.id);
          return (
            <motion.button
              key={egg.id}
              className="relative flex flex-col items-center gap-2 p-3 rounded-xl focus:outline-none focus-visible:ring-2"
              style={{
                background: isFound
                  ? `${egg.color}15`
                  : 'rgba(255,255,255,0.03)',
                border: `1px solid ${isFound ? egg.color + '30' : 'rgba(255,255,255,0.06)'}`,
                boxShadow: isFound ? `0 0 16px ${egg.color}20` : 'none',
                focusVisibleRingColor: egg.color,
              } as React.CSSProperties}
              onClick={() => handleEggClick(egg)}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.92 }}
              aria-label={`Easter egg: ${egg.label}`}
            >
              <motion.span
                className="text-2xl"
                animate={
                  isFound
                    ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }
                    : {}
                }
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ filter: isFound ? 'none' : 'grayscale(0.8) brightness(0.5)' }}
              >
                {egg.emoji}
              </motion.span>

              <span
                className="text-[10px] font-body tracking-wide"
                style={{ color: isFound ? egg.color : 'rgba(255,255,255,0.2)' }}
              >
                {isFound ? egg.label : '???'}
              </span>

              {/* Discovery flash */}
              {isFound && (
                <motion.div
                  className="absolute inset-0 rounded-xl pointer-events-none"
                  style={{ background: egg.color, opacity: 0 }}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Message popup */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[9980] flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              className="relative max-w-sm w-full p-8 rounded-2xl text-center"
              style={{
                background: 'rgba(10,5,20,0.95)',
                border: `1px solid ${active.color}40`,
                boxShadow: `0 0 60px ${active.color}20`,
              }}
              initial={{ scale: 0.7, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7, y: 20 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="absolute inset-x-0 top-0 h-px rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, transparent, ${active.color}60, transparent)` }}
              />

              <motion.div
                className="text-5xl mb-4"
                animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {active.emoji}
              </motion.div>

              <h4
                className="font-display text-2xl font-light mb-2"
                style={{ color: active.color }}
              >
                {active.label}
              </h4>

              <p className="text-white/50 text-xs font-mono tracking-widest uppercase mb-4">
                {active.hint}
              </p>

              <p className="font-accent text-white/75 text-lg leading-relaxed">
                {active.message}
              </p>

              <motion.button
                className="mt-6 px-6 py-2 rounded-full text-xs font-body tracking-widest uppercase"
                style={{
                  background: `${active.color}20`,
                  border: `1px solid ${active.color}30`,
                  color: active.color,
                }}
                onClick={() => setActive(null)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* All found celebration */}
      {found.size === EGGS.length && (
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="font-accent text-green-400 text-xl">
            🌟 You found all the secrets! 🌟
          </p>
          <p className="text-white/30 text-sm mt-1 font-body">
            You truly know how to find the magic.
          </p>
        </motion.div>
      )}
    </div>
  );
}
