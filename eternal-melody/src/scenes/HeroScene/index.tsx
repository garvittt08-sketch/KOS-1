'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import StarField from '@/components/ui/StarField';
import ParticleField from '@/components/ui/ParticleField';
import AuroraBackground from '@/components/ui/AuroraBackground';
import MagneticButton from '@/components/ui/MagneticButton';
import FloatingOrbs from './FloatingOrbs';
import HeroText from './HeroText';
import ShootingStars from './ShootingStars';

export default function HeroScene() {
  const { journeyStarted, startJourney, setAudioEnabled, setAudioPlaying } = useAppStore();
  const [entered, setEntered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Mouse parallax values
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(rawY, { stiffness: 60, damping: 20 });

  const layer1X = useTransform(smoothX, (v) => v * 0.015);
  const layer1Y = useTransform(smoothY, (v) => v * 0.015);
  const layer2X = useTransform(smoothX, (v) => v * -0.025);
  const layer2Y = useTransform(smoothY, (v) => v * -0.025);
  const layer3X = useTransform(smoothX, (v) => v * 0.04);
  const layer3Y = useTransform(smoothY, (v) => v * 0.04);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const cx = window.innerWidth  / 2;
      const cy = window.innerHeight / 2;
      rawX.set(e.clientX - cx);
      rawY.set(e.clientY - cy);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [rawX, rawY]);

  const handleBegin = () => {
    setEntered(true);
    // Small delay for animation, then unlock audio + start journey
    setTimeout(() => {
      setAudioEnabled(true);
      setAudioPlaying(true);
      startJourney();
    }, 800);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="scene relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black"
      aria-label="Hero scene"
    >
      {/* ── Deep cosmos base ─────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 60%, #0d0520 0%, #060210 40%, #000000 100%)',
        }}
      />

      {/* ── Aurora layer ─────────────────────────────────── */}
      <motion.div
        className="absolute inset-0"
        style={{ x: layer1X, y: layer1Y }}
      >
        <AuroraBackground intensity={0.5} />
      </motion.div>

      {/* ── Star field (parallax layer 1) ────────────────── */}
      <motion.div
        className="absolute inset-0"
        style={{ x: layer2X, y: layer2Y }}
      >
        <StarField count={220} interactive={false} />
      </motion.div>

      {/* ── Shooting stars ───────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <ShootingStars />
      </div>

      {/* ── Floating orbs (parallax layer 2) ─────────────── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x: layer3X, y: layer3Y }}
      >
        <FloatingOrbs />
      </motion.div>

      {/* ── Particle field ───────────────────────────────── */}
      <div className="absolute inset-0">
        <ParticleField count={80} speed={0.3} interactive={true} />
      </div>

      {/* ── Radial vignette ──────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.7) 100%)',
        }}
      />

      {/* ── Center content ───────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 gap-8 md:gap-12">

        {/* Subtitle tag */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block h-px w-8 md:w-16 bg-gradient-to-r from-transparent to-white/30" />
          <span className="text-white/40 font-body text-xs tracking-[0.4em] uppercase font-light">
            A cinematic love story
          </span>
          <span className="block h-px w-8 md:w-16 bg-gradient-to-l from-transparent to-white/30" />
        </motion.div>

        {/* Hero title */}
        <HeroText />

        {/* Tagline */}
        <motion.p
          className="font-accent text-xl md:text-2xl text-white/60 max-w-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          Where every note becomes a memory,
          <br />
          and every memory becomes eternal.
        </motion.p>

        {/* CTA button */}
        <AnimatePresence>
          {!journeyStarted && (
            <motion.div
              className="flex flex-col items-center gap-4"
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ delay: 2.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <BeginButton onClick={handleBegin} entered={entered} />

              <motion.p
                className="text-white/25 text-xs font-body tracking-widest"
                animate={{ opacity: [0.25, 0.6, 0.25] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                click to begin with sound
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll hint */}
        {journeyStarted && (
          <motion.div
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-white/30 text-xs tracking-widest font-body uppercase">
              Scroll to explore
            </span>
            <ScrollIndicator />
          </motion.div>
        )}
      </div>

      {/* ── Dynamic light rays ───────────────────────────── */}
      <LightRays />

      {/* ── Bottom fade ──────────────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-20"
        style={{ background: 'linear-gradient(to bottom, transparent, #000)' }}
      />
    </section>
  );
}

/* ── Begin Button ────────────────────────────────────────── */
function BeginButton({ onClick, entered }: { onClick: () => void; entered: boolean }) {
  return (
    <motion.div className="relative">
      {/* Pulsing ring 1 */}
      <motion.div
        className="absolute inset-0 rounded-full border border-purple-500/30"
        animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Pulsing ring 2 */}
      <motion.div
        className="absolute inset-0 rounded-full border border-pink-500/20"
        animate={{ scale: [1, 2.2, 1], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      />

      <MagneticButton
        onClick={onClick}
        variant="primary"
        size="xl"
        strength={0.4}
        className="relative z-10 font-display text-base md:text-lg tracking-[0.25em] px-10 py-5 md:px-16 md:py-6"
        aria-label="Begin the journey"
      >
        <AnimatePresence mode="wait">
          {!entered ? (
            <motion.span
              key="idle"
              className="flex items-center gap-3"
              exit={{ opacity: 0, y: -10 }}
            >
              <motion.span
                animate={{ rotate: [0, 15, -10, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                ✨
              </motion.span>
              Begin the Journey
              <motion.span
                animate={{ rotate: [0, -15, 10, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              >
                ✨
              </motion.span>
            </motion.span>
          ) : (
            <motion.span
              key="loading"
              className="flex items-center gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                ◌
              </motion.span>
              Opening…
            </motion.span>
          )}
        </AnimatePresence>
      </MagneticButton>
    </motion.div>
  );
}

/* ── Scroll Indicator ────────────────────────────────────── */
function ScrollIndicator() {
  return (
    <motion.div
      className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1"
      animate={{ borderColor: ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)'] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <motion.div
        className="w-1 h-2 rounded-full bg-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}

/* ── Light Rays ──────────────────────────────────────────── */
function LightRays() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[
        { rotate: -30, x: '20%',  opacity: 0.04, delay: 0 },
        { rotate:  15, x: '50%',  opacity: 0.06, delay: 1 },
        { rotate: -10, x: '70%',  opacity: 0.03, delay: 2 },
        { rotate:  35, x: '85%',  opacity: 0.05, delay: 0.5 },
      ].map((ray, i) => (
        <motion.div
          key={i}
          className="absolute top-0 w-px h-full origin-top"
          style={{
            left: ray.x,
            transform: `rotate(${ray.rotate}deg)`,
            background: `linear-gradient(to bottom, rgba(200,160,255,${ray.opacity * 3}), rgba(200,160,255,${ray.opacity}), transparent)`,
            width: '1px',
          }}
          animate={{ opacity: [ray.opacity * 0.5, ray.opacity, ray.opacity * 0.5] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: ray.delay }}
        />
      ))}
    </div>
  );
}
