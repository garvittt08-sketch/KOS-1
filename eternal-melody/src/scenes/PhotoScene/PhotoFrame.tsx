'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';

export default function PhotoFrame() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  /* ── 3D Tilt motion values ────────────────────────── */
  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const rotX = useSpring(rawRotX, { stiffness: 200, damping: 25 });
  const rotY = useSpring(rawRotY, { stiffness: 200, damping: 25 });

  // Glare position follows mouse
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useSpring(useMotionValue(0), { stiffness: 200, damping: 30 });

  // Shadow depth from tilt
  const shadowX = useTransform(rotY, [-15, 15], [-20, 20]);
  const shadowY = useTransform(rotX, [-15, 15], [20, -20]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;   // 0..1
    const py = (e.clientY - rect.top)  / rect.height;  // 0..1
    rawRotX.set((py - 0.5) * -24);
    rawRotY.set((px - 0.5) *  24);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(0.18);
  }, [rawRotX, rawRotY, glareX, glareY, glareOpacity]);

  const handleMouseEnter = () => {
    setIsHovering(true);
    glareOpacity.set(0.12);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    rawRotX.set(0);
    rawRotY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div className="flex flex-col items-center gap-0 select-none">
      {/* ── Photo wrapper with perspective ─────────────── */}
      <div style={{ perspective: '1000px' }}>
        <motion.div
          ref={frameRef}
          className="relative cursor-none"
          style={{
            rotateX: rotX,
            rotateY: rotY,
            transformStyle: 'preserve-3d',
            width: 'clamp(260px, 35vw, 380px)',
          }}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          onViewportEnter={() => setTimeout(() => setRevealed(true), 300)}
        >
          {/* Outer frame border */}
          <motion.div
            className="absolute -inset-3 rounded-2xl pointer-events-none"
            style={{
              background:
                'linear-gradient(135deg, rgba(251,191,36,0.3), rgba(244,114,182,0.2), rgba(124,58,237,0.3), rgba(6,182,212,0.2))',
              padding: 1,
            }}
            animate={
              isHovering
                ? {
                    background: [
                      'linear-gradient(135deg, rgba(251,191,36,0.5), rgba(244,114,182,0.4), rgba(124,58,237,0.5))',
                      'linear-gradient(225deg, rgba(6,182,212,0.5), rgba(124,58,237,0.4), rgba(244,114,182,0.5))',
                      'linear-gradient(315deg, rgba(244,114,182,0.5), rgba(251,191,36,0.4), rgba(6,182,212,0.5))',
                      'linear-gradient(135deg, rgba(251,191,36,0.5), rgba(244,114,182,0.4), rgba(124,58,237,0.5))',
                    ],
                  }
                : {}
            }
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />

          {/* Glow ring */}
          <motion.div
            className="absolute -inset-6 rounded-3xl pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(236,72,153,0.2) 0%, rgba(124,58,237,0.1) 50%, transparent 70%)',
              filter: 'blur(20px)',
            }}
            animate={{ opacity: isHovering ? [0.6, 1, 0.6] : [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* Photo container */}
          <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: '3/4' }}>

            {/* Blur-to-focus reveal overlay */}
            <motion.div
              className="absolute inset-0 z-10 pointer-events-none"
              style={{
                background: 'rgba(10,5,20,0.95)',
                backdropFilter: revealed ? 'blur(0px)' : 'blur(40px)',
              }}
              animate={revealed ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* The actual photo */}
            <motion.div
              className="relative w-full h-full"
              animate={
                revealed
                  ? { filter: 'blur(0px) brightness(1)', scale: 1 }
                  : { filter: 'blur(20px) brightness(0.4)', scale: 1.08 }
              }
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src="/images/her-photo.jpg"
                alt="Her beautiful portrait"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 90vw, 380px"
                priority
              />
            </motion.div>

            {/* Glare highlight layer */}
            <motion.div
              className="absolute inset-0 pointer-events-none z-20 rounded-2xl overflow-hidden"
              style={{ opacity: glareOpacity }}
            >
              <motion.div
                className="absolute w-[200%] h-[200%] pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(255,255,255,0.6) 0%, transparent 50%)',
                  x: useTransform(glareX, [0, 100], ['-60%', '10%']),
                  y: useTransform(glareY, [0, 100], ['-60%', '10%']),
                }}
              />
            </motion.div>

            {/* Vignette */}
            <div
              className="absolute inset-0 pointer-events-none z-10 rounded-2xl"
              style={{
                background:
                  'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.4) 100%)',
              }}
            />

            {/* Bottom gradient (for caption overlay) */}
            <div
              className="absolute bottom-0 left-0 right-0 h-1/3 pointer-events-none z-10 rounded-b-2xl"
              style={{
                background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
              }}
            />

            {/* Name overlay on hover */}
            <motion.div
              className="absolute bottom-4 left-0 right-0 z-20 flex justify-center"
              animate={{ opacity: isHovering ? 1 : 0, y: isHovering ? 0 : 8 }}
              transition={{ duration: 0.3 }}
            >
              <span
                className="font-accent text-white/80 text-lg"
                style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}
              >
                Forever Beautiful
              </span>
            </motion.div>
          </div>

          {/* 3D depth shadow */}
          <motion.div
            className="absolute -inset-2 rounded-2xl pointer-events-none"
            style={{
              background: 'transparent',
            boxShadow: useTransform(
                [shadowX, shadowY],
                (latest: number[]) => {
                  const [sx, sy] = latest;
                  return `${sx}px ${sy}px 60px rgba(0,0,0,0.7), ${sx * 0.3}px ${sy * 0.3}px 20px rgba(124,58,237,0.2)`;
                }
              ),
            }}
          />
        </motion.div>
      </div>

      {/* ── Reflection ──────────────────────────────────── */}
      <div
        className="relative overflow-hidden pointer-events-none"
        style={{
          width: 'clamp(260px, 35vw, 380px)',
          height: 'clamp(60px, 8vw, 90px)',
          marginTop: -1,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.9) 100%)',
            zIndex: 2,
          }}
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ transform: 'scaleY(-1)', filter: 'blur(3px)', opacity: 0.25 }}
        >
          <Image
            src="/images/her-photo.jpg"
            alt=""
            fill
            aria-hidden="true"
            className="object-cover object-top"
            sizes="380px"
          />
        </div>
      </div>
    </div>
  );
}
