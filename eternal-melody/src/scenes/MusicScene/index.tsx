'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import StarField from '@/components/ui/StarField';
import AuroraBackground from '@/components/ui/AuroraBackground';
import VinylPlayer from './VinylPlayer';
import AudioVisualizer from './AudioVisualizer';
import MusicControls from './MusicControls';
import Equalizer from './Equalizer';

export default function MusicScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-40%' });
  const { setActiveScene, audioPlaying } = useAppStore();

  useEffect(() => {
    if (isInView) setActiveScene(1);
  }, [isInView, setActiveScene]);

  return (
    <section
      id="music"
      ref={sectionRef}
      className="scene relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black py-24"
      aria-label="Music scene"
    >
      {/* Background layers */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, #0f0520 0%, #05020f 50%, #000 100%)',
        }}
      />
      <motion.div className="absolute inset-0 opacity-40">
        <AuroraBackground
          intensity={0.35}
          colors={['#7c3aed', '#4f46e5', '#0ea5e9', '#7c3aed']}
        />
      </motion.div>
      <div className="absolute inset-0 opacity-30">
        <StarField count={120} interactive={false} />
      </div>

      {/* Ambient glow behind vinyl */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background:
            'radial-gradient(circle, rgba(124,58,237,0.2) 0%, rgba(79,70,229,0.1) 40%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={
          audioPlaying
            ? { scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }
            : { scale: 1, opacity: 0.4 }
        }
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 flex flex-col items-center gap-16">

        {/* Section header */}
        <motion.div
          className="flex flex-col items-center gap-4 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-4">
            <span className="block h-px w-12 bg-gradient-to-r from-transparent to-violet-500/60" />
            <span className="text-violet-400/70 font-body text-xs tracking-[0.4em] uppercase">
              02 / Music Scene
            </span>
            <span className="block h-px w-12 bg-gradient-to-l from-transparent to-violet-500/60" />
          </div>

          <h2
            className="font-display font-light"
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              lineHeight: 1.05,
              background: 'linear-gradient(135deg, #fff 30%, rgba(167,139,250,0.8) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Her Voice
          </h2>

          <p className="font-accent text-white/50 text-xl max-w-md">
            Every note she sings holds a universe of feeling.
          </p>
        </motion.div>

        {/* Main layout: vinyl + controls */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">

          {/* Left — Vinyl player */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -80, scale: 0.85 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <VinylPlayer />
          </motion.div>

          {/* Right — Info + controls */}
          <motion.div
            className="flex flex-col items-center lg:items-start gap-8 w-full max-w-sm"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            {/* Track info */}
            <TrackInfo />

            {/* Music controls */}
            <MusicControls />

            {/* Equalizer */}
            <div className="w-full">
              <Equalizer />
            </div>
          </motion.div>
        </div>

        {/* Bottom — full-width waveform visualizer */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
          <AudioVisualizer />
        </motion.div>
      </div>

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

/* ── Track Info ───────────────────────────────────────────── */
function TrackInfo() {
  return (
    <div className="flex flex-col gap-2 text-center lg:text-left">
      <motion.div
        className="flex items-center gap-2 justify-center lg:justify-start"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <span className="w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
        <span className="text-violet-400/80 text-xs font-mono tracking-widest uppercase">
          Now Playing
        </span>
      </motion.div>

      <h3
        className="font-display font-light text-white"
        style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', lineHeight: 1.1 }}
      >
        Her Eternal Song
      </h3>

      <p className="font-body text-white/40 text-sm tracking-wider">
        Original vocal performance
      </p>

      {/* Decorative line */}
      <motion.div
        className="mt-2 h-px w-16 lg:ml-0 mx-auto"
        style={{
          background: 'linear-gradient(90deg, #7c3aed, #ec4899)',
        }}
        initial={{ scaleX: 0, transformOrigin: 'left' }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
      />
    </div>
  );
}
