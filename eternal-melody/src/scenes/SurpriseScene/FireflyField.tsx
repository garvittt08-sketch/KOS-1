'use client';

import { useEffect, useRef } from 'react';
import { random } from '@/lib/utils';

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  phase: number;
  phaseSpeed: number;
  color: string;
  trail: { x: number; y: number }[];
}

const FF_COLORS = [
  { r: 180, g: 255, b: 100 },
  { r: 255, g: 230, b: 80 },
  { r: 100, g: 255, b: 160 },
  { r: 220, g: 255, b: 140 },
];

export default function FireflyField({ count = 30 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const firefliesRef = useRef<Firefly[]>([]);
  const timeRef = useRef(0);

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

    const createFF = (): Firefly => {
      const c = FF_COLORS[Math.floor(Math.random() * FF_COLORS.length)];
      return {
        x: random(0, canvas.width),
        y: random(0, canvas.height),
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        size: random(2, 5),
        opacity: 0,
        phase: random(0, Math.PI * 2),
        phaseSpeed: random(0.02, 0.06),
        color: `${c.r},${c.g},${c.b}`,
        trail: [],
      };
    };

    firefliesRef.current = Array.from({ length: count }, createFF);

    const draw = (ts: number) => {
      timeRef.current = ts * 0.001;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      firefliesRef.current.forEach((ff) => {
        ff.phase += ff.phaseSpeed;

        // Bioluminescent blink
        ff.opacity = (Math.sin(ff.phase) * 0.5 + 0.5) * 0.9 + 0.1;

        // Wandering movement
        ff.vx += (Math.random() - 0.5) * 0.08;
        ff.vy += (Math.random() - 0.5) * 0.08;
        ff.vx *= 0.96;
        ff.vy *= 0.96;
        ff.x += ff.vx;
        ff.y += ff.vy;

        // Bounce edges
        if (ff.x < 0) { ff.x = 0; ff.vx *= -1; }
        if (ff.x > canvas.width) { ff.x = canvas.width; ff.vx *= -1; }
        if (ff.y < 0) { ff.y = 0; ff.vy *= -1; }
        if (ff.y > canvas.height) { ff.y = canvas.height; ff.vy *= -1; }

        // Record trail
        ff.trail.push({ x: ff.x, y: ff.y });
        if (ff.trail.length > 12) ff.trail.shift();

        // Draw trail
        for (let t = 0; t < ff.trail.length - 1; t++) {
          const alpha = (t / ff.trail.length) * ff.opacity * 0.3;
          ctx.beginPath();
          ctx.moveTo(ff.trail[t].x, ff.trail[t].y);
          ctx.lineTo(ff.trail[t + 1].x, ff.trail[t + 1].y);
          ctx.strokeStyle = `rgba(${ff.color},${alpha})`;
          ctx.lineWidth = ff.size * 0.3;
          ctx.stroke();
        }

        // Outer glow
        const glow = ctx.createRadialGradient(ff.x, ff.y, 0, ff.x, ff.y, ff.size * 5);
        glow.addColorStop(0, `rgba(${ff.color},${ff.opacity * 0.4})`);
        glow.addColorStop(1, `rgba(${ff.color},0)`);
        ctx.beginPath();
        ctx.arc(ff.x, ff.y, ff.size * 5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Core
        const core = ctx.createRadialGradient(ff.x, ff.y, 0, ff.x, ff.y, ff.size);
        core.addColorStop(0, `rgba(255,255,255,${ff.opacity})`);
        core.addColorStop(0.5, `rgba(${ff.color},${ff.opacity * 0.8})`);
        core.addColorStop(1, `rgba(${ff.color},0)`);
        ctx.beginPath();
        ctx.arc(ff.x, ff.y, ff.size, 0, Math.PI * 2);
        ctx.fillStyle = core;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
