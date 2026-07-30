'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import StoryChapter from './StoryChapter';
import StoryTimeline from './StoryTimeline';
import MorphingBlob from './MorphingBlob';

const CHAPTERS = [
  {
    id: 'chapter-1',
    number: '01',
    icon: '✦',
    title: 'The First Note',
    subtitle: 'Where it all began',
    body: 'There is a moment when sound becomes feeling — when a voice transcends the air it travels through and lands somewhere deep inside you. That was the moment I first heard her sing.',
    color: '#7c3aed',
    align: 'left' as const,
    decoration: '♩',
  },
  {
    id: 'chapter-2',
    number: '02',
    icon: '✿',
    title: 'A Portrait in Light',
    subtitle: 'Captured in stillness',
    body: 'Some faces are painted by light itself. Every glance, every smile, every quiet moment holds a universe that words can only circle around but never fully reach.',
    color: '#ec4899',
    align: 'right' as const,
    decoration: '❀',
  },
  {
    id: 'chapter-3',
    number: '03',
    icon: '♡',
    title: 'The Song Between Us',
    subtitle: 'Written in silence',
    body: 'Not every love story is told in sentences. Some live in the space between two heartbeats, in the way a melody lingers long after the music has stopped.',
    color: '#f59e0b',
    align: 'left' as const,
    decoration: '♪',
  },
  {
    id: 'chapter-4',
    number: '04',
    icon: '✧',
    title: 'Eternal',
    subtitle: 'Beyond time',
    body: 'The stars remember everything. They watched the first song ever sung, and they will watch every song that follows. This one, yours — they will keep it forever.',
    color: '#06b6d4',
    align: 'right' as const,
    decoration: '★',
  },
];

export default function StoryScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-40%' });
  const setActiveScene = useAppStore((s) => s.setActiveScene);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  useEffect(() => {
    if (isInView) setActiveScene(4);
  }, [isInView, setActiveScene]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="scene relative w-full overflow-hidden bg-black"
      style={{ minHeight: '200vh' }}
      aria-label="Interactive story scene"
    >
      {/* ── Parallax background ─────────────────────── */}
      <motion.div
        className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none"
        style={{ opacity }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            y: bgY,
            background:
              'radial-gradient(ellipse at 30% 40%, #16063a 0%, #0a0318 40%, #000 100%)',
          }}
        />

        {/* Morphing blobs */}
        <div className="absolute inset-0">
          <MorphingBlob
            color="rgba(124,58,237,0.12)"
            size={700}
            x="15%"
            y="20%"
            duration={18}
          />
          <MorphingBlob
            color="rgba(236,72,153,0.10)"
            size={500}
            x="70%"
            y="60%"
            duration={22}
            delay={4}
          />
          <MorphingBlob
            color="rgba(6,182,212,0.08)"
            size={400}
            x="50%"
            y="80%"
            duration={16}
            delay={8}
          />
        </div>

        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </motion.div>

      {/* ── Scroll content overlaid ─────────────────── */}
      <div className="absolute inset-0 flex flex-col">

        {/* Section header */}
        <motion.div
          className="relative z-10 flex flex-col items-center gap-4 text-center pt-24 pb-16 px-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-4">
            <span className="block h-px w-12 bg-gradient-to-r from-transparent to-amber-500/60" />
            <span className="text-amber-400/70 font-body text-xs tracking-[0.4em] uppercase">
              05 / Story Scene
            </span>
            <span className="block h-px w-12 bg-gradient-to-l from-transparent to-amber-500/60" />
          </div>

          <h2
            className="font-display font-light"
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              lineHeight: 1.05,
              background:
                'linear-gradient(135deg, #fff 20%, rgba(251,191,36,0.9) 60%, rgba(245,158,11,0.8) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Our Story
          </h2>

          <p className="font-accent text-white/50 text-xl max-w-md">
            Four chapters. One eternal feeling.
          </p>
        </motion.div>

        {/* Timeline + Chapters */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 pb-32">
          <div className="relative">
            <StoryTimeline count={CHAPTERS.length} />

            <div className="flex flex-col gap-24">
              {CHAPTERS.map((chapter, i) => (
                <StoryChapter key={chapter.id} chapter={chapter} index={i} />
              ))}
            </div>
          </div>
        </div>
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
