'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'violet' | 'rose' | 'cyan' | 'gold' | 'none';
  blur?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
}

const glowStyles = {
  violet: 'hover:shadow-glow-violet hover:border-violet-500/30',
  rose:   'hover:shadow-glow-rose hover:border-rose-500/30',
  cyan:   'hover:shadow-glow-cyan hover:border-cyan-500/30',
  gold:   'hover:shadow-glow-gold hover:border-amber-500/30',
  none:   '',
};

const blurValues = {
  sm: 'backdrop-blur-sm',
  md: 'backdrop-blur-md',
  lg: 'backdrop-blur-lg',
  xl: 'backdrop-blur-xl',
};

export default function GlassCard({
  children,
  className,
  hover = true,
  glow = 'violet',
  blur = 'lg',
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      className={cn(
        'relative rounded-2xl border border-white/8',
        'bg-white/5',
        blurValues[blur],
        'transition-all duration-500',
        hover && 'hover:bg-white/8',
        hover && glow !== 'none' && glowStyles[glow],
        onClick && 'cursor-none',
        className
      )}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: 'spring', stiffness: 200, damping: 25 }}
    >
      {/* Inner top highlight */}
      <div
        className="absolute inset-x-0 top-0 h-px rounded-t-2xl pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)' }}
      />

      {children}
    </motion.div>
  );
}
