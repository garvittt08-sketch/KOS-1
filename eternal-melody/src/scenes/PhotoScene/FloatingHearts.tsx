'use client';

import { useEffect, useRef } from 'react';
import { random, randomInt } from '@/lib/utils';

interface Heart {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  drift: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  symbol: string;
}

const COLORS = [
  'rgba(244,114,182,',
  'rgba(251,191,36,',
  'rgba(167,139,250,',
  'rgba(248,113,113,',
  'rgba(255,255,255,',
];

const SYMBOLS = ['♡', '❤', '✦', '✿', '✧'];

export default function FloatingHearts() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heartsRef = useRef<Heart[]>([]);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const createHeart = (fromBottom = true): Heart => ({
      x: random(0, canvas.width),
      y: fromBottom ? canvas.height + 20 : random(0, canvas.height),
      size: random(10, 28),
      speed: random(0.4, 1.2),
      opacity: random(0.15, 0.5),
      drift: (Math.random() - 0.5) * 0.8,
      rotation: random(0, Math.PI * 2),
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    });

    // Initialize with random positions
    heartsRef.current = Array.from({ length: 20 }, () => createHeart(false));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      heartsRef.current.forEach((h, i) => {
        h.y -= h.speed;
        h.x += h.drift;
        h.rotation += h.rotationSpeed;

        // Fade out near top, fade in near bottom
        const lifeRatio = 1 - (h.y / canvas.height);
        const alpha = h.opacity * Math.min(1, lifeRatio * 5) * Math.min(1, (canvas.height - h.y) / 100);

        if (h.y < -30) {
          heartsRef.current[i] = createHeart(true);
          return;
        }

        // Horizontal drift boundary
        if (h.x < -20) h.drift = Math.abs(h.drift);
        if (h.x > canvas.width + 20) h.drift = -Math.abs(h.drift);

        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.font = `${h.size}px serif`;
        ctx.fillStyle = `${h.color}1)`;
        ctx.translate(h.x, h.y);
        ctx.rotate(h.rotation);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Soft glow
        ctx.shadowBlur = 12;
        ctx.shadowColor = `${h.color}0.6)`;
        ctx.fillText(h.symbol, 0, 0);
        ctx.shadowBlur = 0;

        ctx.restore();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
