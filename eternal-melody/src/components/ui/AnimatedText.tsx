'use client';

import { motion, Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  text: string;
  className?: string;
  mode?: 'words' | 'chars' | 'lines';
  variant?: 'fadeUp' | 'blurUp' | 'slideLeft' | 'clip' | 'letter3d';
  delay?: number;
  stagger?: number;
  once?: boolean;
  tag?: keyof JSX.IntrinsicElements;
}

const charVariants: Record<string, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 60 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 },
    }),
  },
  blurUp: {
    hidden: { opacity: 0, y: 40, filter: 'blur(12px)' },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 },
    }),
  },
  slideLeft: {
    hidden: { opacity: 0, x: -60 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 },
    }),
  },
  clip: {
    hidden: { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
    visible: (i: number) => ({
      clipPath: 'inset(0% 0 0 0)',
      opacity: 1,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 },
    }),
  },
  letter3d: {
    hidden: { opacity: 0, y: 80, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: 'spring',
        stiffness: 120,
        damping: 14,
        delay: i * 0.04,
      },
    }),
  },
};

export default function AnimatedText({
  text,
  className,
  mode = 'words',
  variant = 'fadeUp',
  delay = 0,
  stagger = 0.08,
  once = true,
  tag: Tag = 'p',
}: AnimatedTextProps) {
  const units = mode === 'chars'
    ? text.split('')
    : mode === 'words'
    ? text.split(' ')
    : [text];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const itemVariants = charVariants[variant];

  return (
    <motion.div
      className={cn('overflow-hidden', className)}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-60px' }}
    >
      {/* @ts-expect-error dynamic tag */}
      <Tag className="flex flex-wrap gap-x-[0.25em] gap-y-0">
        {units.map((unit, i) => (
          <span
            key={i}
            className={cn(
              'inline-block',
              mode === 'chars' && unit === ' ' && 'w-[0.3em]'
            )}
            style={{ perspective: '800px' }}
          >
            <motion.span
              className="inline-block"
              variants={itemVariants}
              custom={i}
            >
              {unit}
              {mode === 'words' && i < units.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}
