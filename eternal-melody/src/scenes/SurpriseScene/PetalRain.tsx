'use client';

import { useEffect, useRef } from 'react';
import { random } from '@/lib/utils';

interface Petal {
  x: number;
  y: number;
  rotation: number;
  rotationSpeed: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  shape: number; // 0 = ellipse, 1 = circle, 2 = leaf
  wobble: number;
  wobbleSpeed: number;
}

const PETAL_COLORS = [
  'rgba(244,114,182,',
  'rgba(251,191,36,',
  'rgba(252,165,165,',
  'rgba(254,240,138,',
  'rgba(216,180,254,',
  'rgba(167,243,208,',
];

export default function PetalRain({ count = 18 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petalsRef = useRef<Petal[]>([]);
  const rafRef = useRef<number>(0);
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

    const createPetal = (startFromTop = true): Petal => ({
      x: random(0, canvas.width),
      y: startFromTop ? random(-80, -10) : random(0, canvas.height),
      rotation: random(0, Math.PI * 2),
      rotationSpeed: (Math.random() - 0.5) * 0.04,
      vx: (Math.random() - 0.5) * 0.8,
      vy: random(0.5, 1.5),
      size: random(6, 16),
      opacity: random(0.4, 0.85),
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      shape: Math.floor(random(0, 3)),
      wobble: random(0, Math.PI * 2),
      wobbleSpeed: random(0.015, 0.04),
    });

    petalsRef.current = Array.from({ length: count }, () => createPetal(false));

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = `${p.color}1)`;

      if (p.shape === 0) {
        // Ellipse petal
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.5, p.size, 0, 0, Math.PI * 2);
        ctx.fill();
        // Vein
        ctx.strokeStyle = `${p.color}0.6)`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(0, p.size);
        ctx.stroke();
      } else if (p.shape === 1) {
        // Round petal
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Leaf-like petal
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.3, p.size * 0.8, p.size * 0.3, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.3, -p.size * 0.8, -p.size * 0.3, 0, -p.size);
        ctx.fill();
      }

      ctx.restore();
    };

    const draw = (ts: number) => {
      timeRef.current = ts * 0.001;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      petalsRef.current.forEach((p, i) => {
        p.wobble += p.wobbleSpeed;
        p.rotation += p.rotationSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.5;
        p.y += p.vy;

        // Drift in wind
        p.vx += Math.sin(timeRef.current * 0.3 + i) * 0.01;
        p.vx = Math.max(-1.5, Math.min(1.5, p.vx));

        if (p.y > canvas.height + 30) {
          petalsRef.current[i] = createPetal(true);
        }

        // Shadow / glow
        ctx.shadowBlur = 6;
        ctx.shadowColor = `${p.color}0.4)`;
        drawPetal(p);
        ctx.shadowBlur = 0;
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
