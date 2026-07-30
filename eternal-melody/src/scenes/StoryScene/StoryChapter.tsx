'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Chapter {
  id: string;
  number: string;
  icon: string;
  title: string;
  subtitle: string;
  body: string;
  color: string;
  align: 'left' | 'right';
  decoration: string;
}

export default function StoryChapter({
  chapter,
  index,
}: {
  chapter: Chapter;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'start 30%'],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [chapter.align === 'left' ? -80 : 80, 0]
  );
  const opacity  = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  const scale    = useTransform(scrollYProgress, [0, 0.8], [0.88, 1]);
  const blurVal  = useTransform(scrollYProgress, [0, 0.7], [16, 0]);

  const isLeft = chapter.align === 'left';

  return (
    <motion.div
      ref={ref}
      className={`relative flex flex-col ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-16`}
      style={{ opacity, x, scale, filter: useTransform(blurVal, (v) => `blur(${v}px)`) }}
    >
      {/* ── Number + icon block ────────────────────── */}
      <div className="flex-shrink-0 flex flex-col items-center gap-3">
        {/* Chapter number */}
        <motion.div
          className="font-mono text-xs tracking-widest"
          style={{ color: `${chapter.color}99` }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.3 }}
        >
          {chapter.number}
        </motion.div>

        {/* Icon orb */}
        <motion.div
          className="relative flex items-center justify-center rounded-full text-2xl"
          style={{
            width: 72,
            height: 72,
            background: `radial-gradient(circle, ${chapter.color}30 0%, ${chapter.color}08 60%, transparent 100%)`,
            border: `1px solid ${chapter.color}40`,
            boxShadow: `0 0 24px ${chapter.color}30`,
          }}
          whileInView={{
            boxShadow: [`0 0 24px ${chapter.color}30`, `0 0 48px ${chapter.color}60`, `0 0 24px ${chapter.color}30`],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          viewport={{ once: true }}
        >
          {chapter.icon}

          {/* Orbit ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: `1px solid ${chapter.color}20` }}
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>
      </div>

      {/* ── Text card ─────────────────────────────── */}
      <div
        className="relative flex-1 p-8 rounded-2xl max-w-lg"
        style={{
          background: `linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))`,
          border: `1px solid ${chapter.color}20`,
          boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px ${chapter.color}10`,
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Top highlight */}
        <div
          className="absolute inset-x-0 top-0 h-px rounded-t-2xl"
          style={{ background: `linear-gradient(90deg, transparent, ${chapter.color}40, transparent)` }}
        />

        {/* Chapter label */}
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-xs font-mono tracking-widest uppercase"
            style={{ color: `${chapter.color}` }}
          >
            {chapter.subtitle}
          </span>
          <motion.span
            className="text-lg"
            animate={{ rotate: [0, 15, -10, 8, 0], scale: [1, 1.2, 0.9, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {chapter.decoration}
          </motion.span>
        </div>

        {/* Title */}
        <h3
          className="font-display font-light mb-4"
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            lineHeight: 1.1,
            color: 'transparent',
            backgroundImage: `linear-gradient(135deg, #fff 40%, ${chapter.color} 100%)`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
          }}
        >
          {chapter.title}
        </h3>

        {/* Body — word-by-word reveal */}
        <WordReveal text={chapter.body} color={chapter.color} />

        {/* Bottom decorative bar */}
        <motion.div
          className="mt-6 h-px rounded-full"
          style={{
            background: `linear-gradient(90deg, ${chapter.color}60, transparent)`,
          }}
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* ── Floating decoration ────────────────────── */}
      <motion.div
        className="absolute pointer-events-none text-4xl opacity-5 select-none hidden md:block"
        style={{
          right: isLeft ? '5%' : 'auto',
          left:  isLeft ? 'auto' : '5%',
          top: '-10%',
          color: chapter.color,
        }}
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, -5, 0],
          opacity: [0.04, 0.08, 0.04],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        {chapter.decoration}
      </motion.div>
    </motion.div>
  );
}

/* ── Word-by-word text reveal ────────────────────────────── */
function WordReveal({ text, color }: { text: string; color: string }) {
  const words = text.split(' ');

  return (
    <p className="font-body text-white/60 text-base leading-relaxed flex flex-wrap gap-x-[0.3em]">
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{
            duration: 0.5,
            delay: i * 0.03,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}
