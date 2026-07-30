'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import FireflyField from './FireflyField';
import PetalRain from './PetalRain';
import EasterEggs from './EasterEggs';
import ShootingStarBurst from './ShootingStarBurst';

export default function SurpriseScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-40%' });
  const { setActiveScene, easterEggsFound } = useAppStore();
  const [secretRevealed, setSecretRevealed] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showBurst, setShowBurst] = useState(false);

  useEffect(() => {
    if (isInView) setActiveScene(5);
  }, [isInView, setActiveScene]);

  const handleSecretClick = () => {
    const next = clickCount + 1;
    setClickCount(next);
    if (next >= 3) {
      setSecretRevealed(true);
      setShowBurst(true);
      setTimeout(() => setShowBurst(false), 3000);
    }
  };

  return (
    <section
      id="surprise"
      ref={sectionRef}
      className="scene relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black py-24"
      aria-label="Surprise scene with hidden interactions"
    >
      {/* ── Dark forest background ──────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 80%, #0a1a0a 0%, #050d05 40%, #000 100%)',
        }}
      />

      {/* ── Firefly field ───────────────────────────── */}
      <div className="absolute inset-0">
        <FireflyField count={35} />
      </div>

      {/* ── Petal rain ──────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <PetalRain count={18} />
      </div>

      {/* ── Shooting star burst (on secret reveal) ──── */}
      <AnimatePresence>
        {showBurst && <ShootingStarBurst />}
      </AnimatePresence>

      {/* ── Fog / bokeh overlay ─────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { x: '10%', y: '30%', size: 300, color: 'rgba(0,100,0,0.06)' },
          { x: '80%', y: '60%', size: 250, color: 'rgba(50,200,50,0.04)' },
          { x: '50%', y: '80%', size: 400, color: 'rgba(20,120,20,0.05)' },
        ].map((b, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: b.size,
              height: b.size,
              left: b.x,
              top: b.y,
              transform: 'translate(-50%,-50%)',
              background: `radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
              filter: 'blur(40px)',
            }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 8 + i * 3, repeat: Infinity, ease: 'easeInOut', delay: i * 2 }}
          />
        ))}
      </div>

      {/* ── Content ─────────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center gap-12 px-6 max-w-3xl mx-auto text-center">

        {/* Section header */}
        <motion.div
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-4">
            <span className="block h-px w-12 bg-gradient-to-r from-transparent to-green-500/60" />
            <span className="text-green-400/70 font-body text-xs tracking-[0.4em] uppercase">
              06 / Hidden Magic
            </span>
            <span className="block h-px w-12 bg-gradient-to-l from-transparent to-green-500/60" />
          </div>

          <h2
            className="font-display font-light"
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              lineHeight: 1.05,
              background:
                'linear-gradient(135deg, #fff 20%, rgba(74,222,128,0.9) 60%, rgba(16,185,129,0.8) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Whispered Secrets
          </h2>

          <p className="font-accent text-white/50 text-xl">
            Look closely. Magic hides in plain sight.
          </p>
        </motion.div>

        {/* ── Secret button (requires 3 clicks to reveal) ── */}
        <motion.div
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.button
            className="relative w-24 h-24 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            style={{
              background: secretRevealed
                ? 'radial-gradient(circle, rgba(74,222,128,0.3), rgba(16,185,129,0.1))'
                : 'radial-gradient(circle, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
              border: secretRevealed
                ? '1px solid rgba(74,222,128,0.4)'
                : '1px solid rgba(255,255,255,0.08)',
              boxShadow: secretRevealed
                ? '0 0 40px rgba(74,222,128,0.3), 0 0 80px rgba(16,185,129,0.15)'
                : 'none',
            }}
            onClick={handleSecretClick}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Discover the secret"
          >
            {/* Pulsing outer rings */}
            {[1, 1.4, 1.8].map((s, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-full border border-green-500/20"
                animate={{ scale: [s, s + 0.3, s], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              />
            ))}

            <motion.span
              className="text-4xl"
              animate={
                secretRevealed
                  ? { rotate: [0, 360], scale: [1, 1.3, 1] }
                  : { rotate: [0, 5, -3, 0] }
              }
              transition={{
                duration: secretRevealed ? 1 : 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {secretRevealed ? '🌟' : '✧'}
            </motion.span>
          </motion.button>

          {/* Click counter hint */}
          {!secretRevealed && (
            <motion.div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: i < clickCount ? 'rgba(74,222,128,0.8)' : 'rgba(255,255,255,0.1)',
                    boxShadow: i < clickCount ? '0 0 8px rgba(74,222,128,0.6)' : 'none',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </motion.div>
          )}

          <p className="text-white/25 text-xs font-body tracking-widest">
            {secretRevealed ? 'You found the magic ✨' : 'Click three times to reveal the secret…'}
          </p>
        </motion.div>

        {/* ── Secret revealed content ─────────────────── */}
        <AnimatePresence>
          {secretRevealed && (
            <motion.div
              className="flex flex-col items-center gap-6"
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="relative p-8 rounded-2xl max-w-md text-center"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(74,222,128,0.2)',
                  boxShadow: '0 0 40px rgba(74,222,128,0.1)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                <div
                  className="absolute inset-x-0 top-0 h-px rounded-t-2xl"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(74,222,128,0.5), transparent)' }}
                />
                <p className="font-accent text-white/80 text-2xl leading-relaxed">
                  "You found the secret garden where I keep all the things I love most about you."
                </p>
                <div className="flex justify-center gap-3 mt-4">
                  {['🌸', '✨', '💫', '🌟', '💕'].map((e, i) => (
                    <motion.span
                      key={i}
                      className="text-xl"
                      animate={{ y: [0, -8, 0], rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    >
                      {e}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Easter eggs panel ───────────────────────── */}
        <EasterEggs />
      </div>

      {/* Top / bottom fades */}
      <div
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none z-20"
        style={{ background: 'linear-gradient(to bottom, #000, transparent)' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-20"
        style={{ background: 'linear-gradient(to top, #000, transparent)' }}
      />
    </section>
  );
}
