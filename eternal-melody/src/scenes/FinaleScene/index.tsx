'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import AuroraBackground from '@/components/ui/AuroraBackground';
import ConfettiCanvas from './ConfettiCanvas';
import HeartParticles from './HeartParticles';
import AuroraSky from './AuroraSky';
import ThankYouMessage from './ThankYouMessage';

export default function FinaleScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-30%' });
  const { setActiveScene, finaleTriggered, setFinaleTriggered, setAudioVolume } = useAppStore();
  const [confettiActive, setConfettiActive] = useState(false);

  useEffect(() => {
    if (isInView) {
      setActiveScene(6);
      if (!finaleTriggered) {
        setFinaleTriggered(true);
        // Trigger confetti burst after short delay
        setTimeout(() => setConfettiActive(true), 600);
        // Fade music slowly
        let vol = 0.7;
        const fade = setInterval(() => {
          vol = Math.max(0.15, vol - 0.02);
          setAudioVolume(vol);
          if (vol <= 0.15) clearInterval(fade);
        }, 400);
      }
    }
  }, [isInView, finaleTriggered, setActiveScene, setFinaleTriggered, setAudioVolume]);

  return (
    <section
      id="finale"
      ref={sectionRef}
      className="scene relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black"
      aria-label="Finale scene"
    >
      {/* ── Aurora sky background ───────────────────── */}
      <div className="absolute inset-0">
        <AuroraSky active={finaleTriggered} />
      </div>

      {/* ── Framer aurora overlay ────────────────────── */}
      <div className="absolute inset-0 opacity-60">
        <AuroraBackground
          intensity={0.8}
          colors={['#7c3aed', '#ec4899', '#06b6d4', '#10b981']}
        />
      </div>

      {/* ── Confetti burst ───────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <ConfettiCanvas active={confettiActive} />
      </div>

      {/* ── Floating heart particles ─────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <HeartParticles active={finaleTriggered} />
      </div>

      {/* ── Radial vignette ──────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.5) 100%)',
        }}
      />

      {/* ── Main content ─────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center gap-12 px-6 text-center max-w-3xl mx-auto">

        {/* Section tag */}
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block h-px w-12 bg-gradient-to-r from-transparent to-white/40" />
          <span className="text-white/50 font-body text-xs tracking-[0.4em] uppercase">
            07 / Finale
          </span>
          <span className="block h-px w-12 bg-gradient-to-l from-transparent to-white/40" />
        </motion.div>

        {/* Thank-you message with animated reveal */}
        <ThankYouMessage active={finaleTriggered} />

        {/* Decorative emoji row */}
        <motion.div
          className="flex gap-4 text-3xl"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.8, type: 'spring', stiffness: 120 }}
        >
          {['🌟', '♡', '✨', '♪', '✨', '♡', '🌟'].map((e, i) => (
            <motion.span
              key={i}
              animate={{
                y:      [0, -12, 0],
                rotate: [0, i % 2 === 0 ? 15 : -15, 0],
                scale:  [1, 1.2, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeInOut',
              }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>

        {/* Replay button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 2.4 }}
        >
          <motion.button
            className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full font-body text-sm tracking-widest uppercase overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.15)',
            }}
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            whileHover={{ scale: 1.04, borderColor: 'rgba(255,255,255,0.3)' }}
            whileTap={{ scale: 0.96 }}
            aria-label="Return to beginning"
          >
            {/* Shimmer */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%)',
                backgroundSize: '200% 100%',
              }}
              initial={{ backgroundPosition: '200% center' }}
              whileHover={{ backgroundPosition: '-200% center' }}
              transition={{ duration: 0.8 }}
            />
            <span>↑</span>
            <span>Return to the Beginning</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Top fade */}
      <div
        className="absolute top-0 left-0 right-0 h-40 pointer-events-none z-10"
        style={{ background: 'linear-gradient(to bottom, #000, transparent)' }}
      />

      {/* Bottom signature */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 3, duration: 1.5 }}
      >
        <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <p className="text-white/20 text-xs font-body tracking-[0.3em] uppercase">
          Eternal Melody · Made with ♡
        </p>
      </motion.div>
    </section>
  );
}
