'use client';

import { useRef, useEffect, RefObject } from 'react';
import { useMotionValue, useSpring, MotionValue } from 'framer-motion';

interface MagneticResult {
  ref: RefObject<HTMLElement>;
  x: MotionValue<number>;
  y: MotionValue<number>;
}

/**
 * Magnetic button effect — the element gently follows the cursor
 * when hovering over it and snaps back on leave.
 */
export function useMagneticButton(strength = 0.4): MagneticResult {
  const ref = useRef<HTMLElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 300, damping: 20, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 300, damping: 20, mass: 0.5 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      rawX.set((e.clientX - cx) * strength);
      rawY.set((e.clientY - cy) * strength);
    };

    const handleLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [rawX, rawY, strength]);

  return { ref, x, y };
}
