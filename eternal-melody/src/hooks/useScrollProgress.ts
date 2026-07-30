'use client';

import { useEffect, RefObject } from 'react';
import { useMotionValue, MotionValue } from 'framer-motion';

/**
 * Returns a MotionValue (0–1) representing how far the element
 * has been scrolled through the viewport.
 */
export function useScrollProgress(ref: RefObject<HTMLElement>): MotionValue<number> {
  const progress = useMotionValue(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when element enters bottom of viewport, 1 when it leaves top
      const p = 1 - (rect.bottom / (vh + rect.height));
      progress.set(Math.min(1, Math.max(0, p)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial
    return () => window.removeEventListener('scroll', handleScroll);
  }, [ref, progress]);

  return progress;
}
