'use client';

import { useEffect, useRef } from 'react';
import { random } from '@/lib/utils';

interface Heart {
  x: number; y: number;
  vx: number; vy: number;
  size: number;
  opacity: number;
  color: string;
  rotation: number;
  rotSpeed: number;
  wobble: number;
  wobbleSpeed: number;
  symbol: string;
}

const SYMBOLS = ['♡','❤','💕','✦','✧','✿','♪','★'];
const COLORS  = [
  'rgba(244,63,94,',
  'rgba(236,72,153,',
  'rgba(167,139,250,',
  'rgba(251,191,36,',
  'rgba(255,255,255,',
  'rgba(6,182,212,',
];

export default function HeartParticles({ active }: { active: boolean }) {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const heartsRef  = useRef<Heart[]>([]);
  const rafRef     = useRef<number>(0);
  const spawnTimer = useRef(0);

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

    const spawn = () => {
      heartsRef.current.push({
        x: random(canvas.width * 0.1, canvas.width * 0.9),
        y: canvas.height + 20,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -(random(1.5, 3.5)),
        size: random(14, 32),
        opacity: random(0.5, 0.9),
        color: COLORS[Math.floor(random(0, COLORS.length))],
        rotation: random(-0.3, 0.3),
        rotSpeed: (Math.random() - 0.5) * 0.03,
        wobble: random(0, Math.PI * 2),
        wobbleSpeed: random(0.02, 0.05),
        symbol: SYMBOLS[Math.floor(random(0, SYMBOLS.length))],
      });
    };

    const draw = (ts: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (active && ts > spawnTimer.current) {
        spawn();
        if (heartsRef.current.length < 60) spawn(); // double spawn when few
        spawnTimer.current = ts + random(120, 280);
      }

      heartsRef.current = heartsRef.current.filter((h) => h.opacity > 0.02);

      heartsRef.current.forEach((h) => {
        h.wobble += h.wobbleSpeed;
        h.x += h.vx + Math.sin(h.wobble) * 0.6;
        h.y += h.vy;
        h.rotation += h.rotSpeed;
        h.vy *= 0.999; // very slight gravity

        // Fade when near top
        if (h.y < canvas.height * 0.2) h.opacity -= 0.012;

        ctx.save();
        ctx.globalAlpha = h.opacity;
        ctx.font = `${h.size}px serif`;
        ctx.fillStyle = `${h.color}1)`;
        ctx.translate(h.x, h.y);
        ctx.rotate(h.rotation);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        // Glow
        ctx.shadowBlur = 16;
        ctx.shadowColor = `${h.color}0.7)`;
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
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
