'use client';

import { useRef, useEffect, MutableRefObject } from 'react';
import { useMotionValue, MotionValue } from 'framer-motion';

interface ParallaxOptions {
  strength?: number;   // 0–1, how strong the effect is
  inverted?: boolean;  // invert the direction
  smooth?: number;     // lerp factor 0–1
}

/**
 * Returns two MotionValues (x, y) that follow the mouse with parallax.
 * Attach to a motion element via style={{ x, y }}.
 */
export function useParallax(options: ParallaxOptions = {}): {
  x: MotionValue<number>;
  y: MotionValue<number>;
} {
  const { strength = 0.3, inverted = false, smooth = 0.08 } = options;
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const targetX = useRef(0);
  const targetY = useRef(0);
  const currentX = useRef(0);
  const currentY = useRef(0);
  const raf = useRef<number>(0);
  const sign = inverted ? -1 : 1;

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const cx = window.innerWidth  / 2;
      const cy = window.innerHeight / 2;
      targetX.current = ((e.clientX - cx) / cx) * strength * 100 * sign;
      targetY.current = ((e.clientY - cy) / cy) * strength * 100 * sign;
    };

    const tick = () => {
      currentX.current += (targetX.current - currentX.current) * smooth;
      currentY.current += (targetY.current - currentY.current) * smooth;
      x.set(currentX.current);
      y.set(currentY.current);
      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf.current);
    };
  }, [strength, inverted, smooth, sign, x, y]);

  return { x, y };
}

/**
 * Tilt effect on an element ref based on mouse position inside that element.
 */
export function useTilt(ref: MutableRefObject<HTMLElement | null>, maxTilt = 15) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;   // 0..1
      const py = (e.clientY - rect.top)  / rect.height;  // 0..1
      rotateX.set((py - 0.5) * -maxTilt * 2);
      rotateY.set((px - 0.5) *  maxTilt * 2);
      glareX.set(px * 100);
      glareY.set(py * 100);
    };

    const handleLeave = () => {
      rotateX.set(0);
      rotateY.set(0);
      glareX.set(50);
      glareY.set(50);
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [ref, maxTilt, rotateX, rotateY, glareX, glareY]);

  return { rotateX, rotateY, glareX, glareY };
}
