'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

export default function VinylPlayer() {
  const { audioPlaying, setAudioPlaying } = useAppStore();

  // Magnetic effect for play button
  const btnRef = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const btnX = useSpring(rawX, { stiffness: 300, damping: 20 });
  const btnY = useSpring(rawY, { stiffness: 300, damping: 20 });

  const handleBtnMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left - rect.width / 2) * 0.4);
    rawY.set((e.clientY - rect.top - rect.height / 2) * 0.4);
  };
  const handleBtnLeave = () => { rawX.set(0); rawY.set(0); };

  const needleAngle = audioPlaying ? -5 : 22;

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{ width: 320, height: 320 }}
    >
      {/* ── Turntable platter base ──────────────────────── */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle at 40% 35%, #1c1c2e 0%, #0d0d1a 55%, #060610 100%)',
          boxShadow:
            '0 0 0 1px rgba(255,255,255,0.05), 0 40px 120px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      />

      {/* ── Vinyl record (spins when playing) ──────────── */}
      <motion.div
        className="absolute rounded-full overflow-hidden"
        style={{ width: 280, height: 280 }}
        animate={{ rotate: audioPlaying ? 360 : 0 }}
        transition={
          audioPlaying
            ? { duration: 3, repeat: Infinity, ease: 'linear' }
            : { duration: 0.8, ease: 'easeOut' }
        }
      >
        {/* Record body */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'conic-gradient(from 0deg, #080812 0deg, #111121 1.5deg, #080812 3deg, #0e0e1e 5deg, #080812 6deg)',
          }}
        />

        {/* Center label */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center"
          style={{
            width: 92,
            height: 92,
            background:
              'radial-gradient(circle at 40% 35%, #9333ea 0%, #6d28d9 50%, #1e1b4b 100%)',
            boxShadow:
              '0 0 24px rgba(124,58,237,0.7), inset 0 1px 0 rgba(255,255,255,0.2)',
          }}
        >
          <div
            className="rounded-full"
            style={{
              width: 10,
              height: 10,
              background: 'radial-gradient(circle, #111 60%, #000 100%)',
              boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.1)',
            }}
          />
        </div>

        {/* Groove rings */}
        {[52, 76, 96, 116, 132].map((r) => (
          <div
            key={r}
            className="absolute rounded-full pointer-events-none"
            style={{
              width:  r * 2,
              height: r * 2,
              left: '50%',
              top:  '50%',
              transform: 'translate(-50%, -50%)',
              border: '1px solid rgba(255,255,255,0.025)',
            }}
          />
        ))}

        {/* Shine */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              'conic-gradient(from 80deg at 30% 25%, rgba(255,255,255,0.05) 0deg, transparent 25deg, transparent 300deg, rgba(255,255,255,0.02) 360deg)',
          }}
        />
      </motion.div>

      {/* ── Tonearm ────────────────────────────────────── */}
      <motion.div
        className="absolute"
        style={{
          transformOrigin: '10px 10px',
          top: -12,
          right: -12,
          zIndex: 20,
          pointerEvents: 'none',
        }}
        animate={{ rotate: needleAngle }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Pivot */}
        <div
          className="absolute"
          style={{
            width: 18,
            height: 18,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #aaa 0%, #555 60%, #222 100%)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.8)',
          }}
        />

        <svg
          width="150"
          height="150"
          style={{ overflow: 'visible' }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="armGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#bbb" />
              <stop offset="50%"  stopColor="#777" />
              <stop offset="100%" stopColor="#333" />
            </linearGradient>
          </defs>
          {/* Main arm */}
          <line x1="9" y1="9" x2="98" y2="118"
            stroke="url(#armGrad)" strokeWidth="3.5" strokeLinecap="round" />
          {/* Head shell */}
          <line x1="98" y1="118" x2="110" y2="110"
            stroke="#999" strokeWidth="3" strokeLinecap="round" />
          {/* Needle */}
          <line x1="110" y1="110" x2="118" y2="123"
            stroke="#ddd" strokeWidth="1.5" strokeLinecap="round" />
          {/* Needle tip glow */}
          {audioPlaying && (
            <g>
              <circle cx="118" cy="125" r="5" fill="rgba(236,72,153,0.7)">
                <animate attributeName="r" values="3;7;3" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
              </circle>
            </g>
          )}
        </svg>
      </motion.div>

      {/* ── Play / Pause button ─────────────────────────── */}
      <motion.button
        ref={btnRef}
        className="absolute bottom-3 right-3 z-30 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
        style={{
          width: 48,
          height: 48,
          background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
          boxShadow: '0 0 24px rgba(124,58,237,0.7)',
          x: btnX,
          y: btnY,
        }}
        onMouseMove={handleBtnMove}
        onMouseLeave={handleBtnLeave}
        onClick={() => setAudioPlaying(!audioPlaying)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label={audioPlaying ? 'Pause music' : 'Play music'}
      >
        {audioPlaying ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="white" aria-hidden="true">
            <rect x="2" y="1" width="4" height="12" rx="1" />
            <rect x="8" y="1" width="4" height="12" rx="1" />
          </svg>
        ) : (
          <svg width="12" height="14" viewBox="0 0 12 14" fill="white"
            style={{ marginLeft: 2 }} aria-hidden="true">
            <path d="M0 0 L12 7 L0 14 Z" />
          </svg>
        )}
      </motion.button>

      {/* ── Playing glow ring ────────────────────────────── */}
      {audioPlaying && (
        <>
          <motion.div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              border: '1.5px solid rgba(124,58,237,0.45)',
            }}
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.98, 1.02, 0.98] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
              inset: -18,
              border: '1px solid rgba(236,72,153,0.18)',
            }}
            animate={{
              opacity: [0.15, 0.5, 0.15],
              rotate: [0, 360],
            }}
            transition={{
              opacity: { duration: 3, repeat: Infinity },
              rotate: { duration: 14, repeat: Infinity, ease: 'linear' },
            }}
          />
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
              inset: -36,
              border: '1px solid rgba(124,58,237,0.1)',
            }}
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
          />
        </>
      )}
    </div>
  );
}
