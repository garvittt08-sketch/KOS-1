'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import StarField from '@/components/ui/StarField';
import CinematicPlayer from './CinematicPlayer';

export default function VideoScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-40%' });
  const setActiveScene = useAppStore((s) => s.setActiveScene);

  useEffect(() => {
    if (isInView) setActiveScene(3);
  }, [isInView, setActiveScene]);

  return (
    <section
      id="video"
      ref={sectionRef}
      className="scene relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black py-24 md:py-32"
      aria-label="Video scene"
    >
      {/* ── Background ─────────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, #0a0a1f 0%, #050510 50%, #000 100%)',
        }}
      />
      <div className="absolute inset-0 opacity-25">
        <StarField count={80} interactive={false} />
      </div>

      {/* ── Section header ─────────────────────────────── */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-4 text-center mb-12 px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-4">
          <span className="block h-px w-12 bg-gradient-to-r from-transparent to-cyan-500/60" />
          <span className="text-cyan-400/70 font-body text-xs tracking-[0.4em] uppercase">
            04 / Video Scene
          </span>
          <span className="block h-px w-12 bg-gradient-to-l from-transparent to-cyan-500/60" />
        </div>

        <h2
          className="font-display font-light"
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 6rem)',
            lineHeight: 1.05,
            background:
              'linear-gradient(135deg, #fff 30%, rgba(34,211,238,0.8) 70%, rgba(99,102,241,0.9) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Her Performance
        </h2>

        <p className="font-accent text-white/50 text-xl max-w-md">
          Watch as her voice fills the world with wonder.
        </p>
      </motion.div>

      {/* ── Cinematic player ───────────────────────────── */}
      <motion.div
        className="relative z-10 w-full max-w-4xl mx-auto px-4"
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <CinematicPlayer />
      </motion.div>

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
