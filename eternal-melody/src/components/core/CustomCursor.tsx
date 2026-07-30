'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

interface Trail {
  id: number;
  x: number;
  y: number;
  opacity: number;
}

export default function CustomCursor() {
  const cursorVariant = useAppStore((s) => s.cursorVariant);
  const [visible, setVisible] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [trails, setTrails] = useState<Trail[]>([]);
  const trailIdRef = useRef(0);
  const trailRef = useRef<Trail[]>([]);

  // Raw mouse position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smoothed dot (fast)
  const dotX = useSpring(mouseX, { stiffness: 1000, damping: 60 });
  const dotY = useSpring(mouseY, { stiffness: 1000, damping: 60 });

  // Smoothed ring (slow)
  const ringX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const ringY = useSpring(mouseY, { stiffness: 120, damping: 22 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      // Add trail particle
      const id = trailIdRef.current++;
      const newTrail: Trail = { id, x: e.clientX, y: e.clientY, opacity: 1 };
      trailRef.current = [...trailRef.current.slice(-12), newTrail];
      setTrails([...trailRef.current]);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setClicked(true);
    const onUp = () => setClicked(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    // Add hover class to interactive elements
    const addHoverListeners = () => {
      const interactives = document.querySelectorAll('a, button, [data-cursor="hover"], input, textarea, select, [role="button"]');
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', () => useAppStore.getState().setCursorVariant('hover'));
        el.addEventListener('mouseleave', () => useAppStore.getState().setCursorVariant('default'));
      });
    };
    addHoverListeners();

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [mouseX, mouseY]);

  const isHovering = cursorVariant === 'hover';
  const isText = cursorVariant === 'text';

  return (
    <>
      {/* Trail particles */}
      {trails.map((trail, i) => (
        <motion.div
          key={trail.id}
          className="fixed pointer-events-none z-[99997] rounded-full"
          style={{
            left: trail.x,
            top: trail.y,
            x: '-50%',
            y: '-50%',
            width: Math.max(2, (i / trails.length) * 8),
            height: Math.max(2, (i / trails.length) * 8),
            opacity: (i / trails.length) * 0.4,
            background: `radial-gradient(circle, rgba(236,72,153,${(i / trails.length) * 0.8}), rgba(124,58,237,${(i / trails.length) * 0.4}))`,
          }}
          initial={{ scale: 1 }}
          animate={{ scale: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      ))}

      {/* Outer ring */}
      <motion.div
        className={cn(
          'fixed top-0 left-0 pointer-events-none z-[99998] rounded-full border transition-[width,height,background,border-color]',
          visible ? 'opacity-100' : 'opacity-0',
          isHovering
            ? 'border-purple-400/70 bg-purple-500/10'
            : isText
            ? 'border-white/80 bg-white/5'
            : 'border-white/40 bg-transparent'
        )}
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: clicked ? 32 : isHovering ? 56 : isText ? 3 : 40,
          height: clicked ? 32 : isHovering ? 56 : isText ? 40 : 40,
          transition: 'width 0.3s cubic-bezier(0.16,1,0.3,1), height 0.3s cubic-bezier(0.16,1,0.3,1), background 0.2s ease, border-color 0.2s ease',
          mixBlendMode: 'difference',
        }}
      />

      {/* Inner dot */}
      <motion.div
        className={cn(
          'fixed top-0 left-0 pointer-events-none z-[99999] rounded-full',
          visible ? 'opacity-100' : 'opacity-0',
          isHovering ? 'bg-purple-300' : 'bg-white'
        )}
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          width: clicked ? 4 : isHovering ? 6 : 8,
          height: clicked ? 4 : isHovering ? 6 : 8,
          mixBlendMode: 'difference',
          transition: 'width 0.15s ease, height 0.15s ease, background 0.2s ease',
        }}
      />

      {/* Glow bloom on hover */}
      {isHovering && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-[99996] rounded-full"
          style={{
            x: ringX,
            y: ringY,
            translateX: '-50%',
            translateY: '-50%',
            width: 80,
            height: 80,
            background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)',
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </>
  );
}
