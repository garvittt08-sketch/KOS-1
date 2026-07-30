'use client';

import { ReactNode, useRef } from 'react';
import { motion } from 'framer-motion';
import { useMagneticButton } from '@/hooks/useMagneticButton';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
  disabled?: boolean;
  variant?: 'primary' | 'ghost' | 'glass' | 'glow';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  'aria-label'?: string;
}

const variants = {
  primary: 'bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-glow-violet hover:shadow-glow-rose',
  ghost: 'border border-white/20 text-white hover:border-white/50 hover:bg-white/5',
  glass: 'glass text-white hover:glass-heavy',
  glow: 'border border-purple-500/50 text-white bg-purple-500/10 hover:bg-purple-500/20 hover:border-purple-400',
};

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
  xl: 'px-12 py-5 text-lg',
};

export default function MagneticButton({
  children,
  className,
  onClick,
  strength = 0.35,
  disabled = false,
  variant = 'primary',
  size = 'md',
  'aria-label': ariaLabel,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const { ref, x, y } = useMagneticButton(strength);

  return (
    <motion.button
      ref={(el) => {
        (btnRef as React.MutableRefObject<HTMLButtonElement | null>).current = el;
        (ref as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      style={{ x, y }}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 rounded-full font-body font-medium tracking-widest uppercase',
        'transition-all duration-300 cursor-none select-none overflow-hidden',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black',
        'disabled:opacity-40 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {/* Shimmer overlay on hover */}
      <motion.span
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)',
          backgroundSize: '200% 100%',
        }}
        initial={{ backgroundPosition: '200% center' }}
        whileHover={{ backgroundPosition: '-200% center' }}
        transition={{ duration: 0.8, ease: 'linear' }}
      />

      {/* Ripple on tap */}
      <motion.span
        className="absolute inset-0 rounded-full bg-white/20 pointer-events-none"
        initial={{ scale: 0, opacity: 0.5 }}
        whileTap={{ scale: 2.5, opacity: 0 }}
        transition={{ duration: 0.5 }}
      />

      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
