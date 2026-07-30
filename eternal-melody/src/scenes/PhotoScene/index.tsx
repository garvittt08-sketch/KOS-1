'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import StarField from '@/components/ui/StarField';
import PhotoFrame from './PhotoFrame';
import PhotoCaption from './PhotoCaption';
import FloatingHearts from './FloatingHearts';

export default function PhotoScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-40%' });
  const setActiveScene = useAppStore((s) => s.setActiveScene);

  useEffect(() => {
    if (isInView) setActiveScene(2);
  }, [isInView, setActiveScene]);

  return (
    <section
      id="photo"
      ref={sectionRef}
      className="scene relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black py-24 md:py-32"
      aria-label="Photo scene"
    >
      {/* ── Background ─────────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 60% 40%, #1a0a2e 0%, #0a0514 40%, #000 100%)',
        }}
      />

      {/* Soft star field */}
      <div className="absolute inset-0 opacity-40">
        <StarField count={100} interactive={false} />
      </div>

      {/* Ambient glow that follows photo position */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          width: 800,
          height: 800,
          left: '50%',
          top: '40%',
          transform: 'translate(-50%, -50%)',
          background:
            'radial-gradient(ellipse at center, rgba(236,72,153,0.12) 0%, rgba(124,58,237,0.08) 40%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{ scale: [1, 1.05, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <FloatingHearts />
      </div>

      {/* ── Section header ─────────────────────────────── */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-4 text-center mb-16 px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-4">
          <span className="block h-px w-12 bg-gradient-to-r from-transparent to-rose-500/60" />
          <span className="text-rose-400/70 font-body text-xs tracking-[0.4em] uppercase">
            03 / Photo Scene
          </span>
          <span className="block h-px w-12 bg-gradient-to-l from-transparent to-rose-500/60" />
        </div>

        <h2
          className="font-display font-light"
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 6rem)',
            lineHeight: 1.05,
            background:
              'linear-gradient(135deg, #fff 30%, rgba(251,191,36,0.8) 70%, rgba(244,114,182,0.9) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Her Portrait
        </h2>

        <p className="font-accent text-white/50 text-xl max-w-md">
          Captured in a single frame, a lifetime of beauty.
        </p>
      </motion.div>

      {/* ── Main layout ────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">

        {/* Photo frame — left / center */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, filter: 'blur(30px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <PhotoFrame />
        </motion.div>

        {/* Caption — right */}
        <motion.div
          className="flex flex-col items-center lg:items-start max-w-sm"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        >
          <PhotoCaption />
        </motion.div>
      </div>

      {/* ── Decorative corner ornaments ────────────────── */}
      <CornerOrnaments />

      {/* Top / bottom fades */}
      <div
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #000, transparent)' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #000, transparent)' }}
      />
    </section>
  );
}

function CornerOrnaments() {
  return (
    <>
      {/* Top-left */}
      <motion.svg
        className="absolute top-8 left-8 opacity-10 pointer-events-none"
        width="80" height="80" viewBox="0 0 80 80"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 0.1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <path d="M0 0 L30 0 M0 0 L0 30" stroke="white" strokeWidth="1" fill="none"/>
        <circle cx="6" cy="6" r="3" fill="rgba(244,114,182,0.5)" />
      </motion.svg>

      {/* Top-right */}
      <motion.svg
        className="absolute top-8 right-8 opacity-10 pointer-events-none"
        width="80" height="80" viewBox="0 0 80 80"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 0.1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <path d="M80 0 L50 0 M80 0 L80 30" stroke="white" strokeWidth="1" fill="none"/>
        <circle cx="74" cy="6" r="3" fill="rgba(124,58,237,0.5)" />
      </motion.svg>

      {/* Bottom-left */}
      <motion.svg
        className="absolute bottom-8 left-8 opacity-10 pointer-events-none"
        width="80" height="80" viewBox="0 0 80 80"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 0.1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.7 }}
      >
        <path d="M0 80 L30 80 M0 80 L0 50" stroke="white" strokeWidth="1" fill="none"/>
        <circle cx="6" cy="74" r="3" fill="rgba(251,191,36,0.5)" />
      </motion.svg>

      {/* Bottom-right */}
      <motion.svg
        className="absolute bottom-8 right-8 opacity-10 pointer-events-none"
        width="80" height="80" viewBox="0 0 80 80"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 0.1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <path d="M80 80 L50 80 M80 80 L80 50" stroke="white" strokeWidth="1" fill="none"/>
        <circle cx="74" cy="74" r="3" fill="rgba(6,182,212,0.5)" />
      </motion.svg>
    </>
  );
}
