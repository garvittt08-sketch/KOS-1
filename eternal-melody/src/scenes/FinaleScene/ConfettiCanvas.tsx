'use client';

import { useEffect, useRef } from 'react';
import { random } from '@/lib/utils';

interface Piece {
  x: number; y: number;
  vx: number; vy: number;
  rotation: number;
  rotationSpeed: number;
  size: number;
  color: string;
  shape: 'rect' | 'circle' | 'triangle' | 'star';
  gravity: number;
  drag: number;
  opacity: number;
}

const COLORS = [
  '#7c3aed','#ec4899','#06b6d4','#f59e0b',
  '#10b981','#f43f5e','#a78bfa','#fb7185',
  '#fcd34d','#6ee7b7','#93c5fd','#fff',
];

export default function ConfettiCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const piecesRef = useRef<Piece[]>([]);
  const rafRef    = useRef<number>(0);
  const burstFired = useRef(false);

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

    const burst = () => {
      const count = 200;
      const cx = canvas.width / 2;
      const cy = canvas.height * 0.4;

      for (let i = 0; i < count; i++) {
        const angle = random(0, Math.PI * 2);
        const speed = random(4, 18);
        const shape = (['rect','circle','triangle','star'] as const)[Math.floor(random(0, 4))];
        piecesRef.current.push({
          x: cx + random(-80, 80),
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - random(4, 10),
          rotation: random(0, Math.PI * 2),
          rotationSpeed: (Math.random() - 0.5) * 0.2,
          size: random(5, 14),
          color: COLORS[Math.floor(random(0, COLORS.length))],
          shape,
          gravity: random(0.15, 0.3),
          drag: random(0.97, 0.995),
          opacity: 1,
        });
      }
    };

    const drawPiece = (p: Piece) => {
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.strokeStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      switch (p.shape) {
        case 'rect':
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          break;
        case 'circle':
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
          break;
        case 'triangle':
          ctx.beginPath();
          ctx.moveTo(0, -p.size / 2);
          ctx.lineTo(p.size / 2, p.size / 2);
          ctx.lineTo(-p.size / 2, p.size / 2);
          ctx.closePath();
          ctx.fill();
          break;
        case 'star': {
          const s = p.size / 2;
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const outerA = (i * 4 * Math.PI) / 5 - Math.PI / 2;
            const innerA = outerA + (2 * Math.PI) / 10;
            ctx.lineTo(Math.cos(outerA) * s, Math.sin(outerA) * s);
            ctx.lineTo(Math.cos(innerA) * s * 0.4, Math.sin(innerA) * s * 0.4);
          }
          ctx.closePath();
          ctx.fill();
          break;
        }
      }
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      piecesRef.current = piecesRef.current.filter((p) => p.opacity > 0.01);

      piecesRef.current.forEach((p) => {
        p.vy += p.gravity;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        // Fade out when near bottom or slow
        if (p.y > canvas.height * 0.9) p.opacity -= 0.02;
        if (Math.abs(p.vx) < 0.1 && Math.abs(p.vy) < 0.5) p.opacity -= 0.008;

        drawPiece(p);
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    if (active && !burstFired.current) {
      burstFired.current = true;
      burst();
      // Second burst
      setTimeout(burst, 600);
      // Third burst
      setTimeout(burst, 1400);
    }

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
